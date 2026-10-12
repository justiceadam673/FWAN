import {
  getBackendMode,
  getCandidateUrls,
  getBaseUrl,
  refreshBackend,
  reportFailure,
  reportSuccess,
  subscribe as subscribeBackend,
} from "./backendManager";

const KEY = "fwan_token";

export const getToken = () => localStorage.getItem(KEY);
export const setToken = (token) => (token ? localStorage.setItem(KEY, token) : localStorage.removeItem(KEY));

export class ApiError extends Error {
  constructor(status, body) {
    super(body?.error?.message || `Request failed (${status})`);
    this.status = status;
    this.code = body?.error?.code;
    this.details = body?.error?.details;
  }
}

async function fetchAt(url, method, path, body, auth) {
  const headers = { "Content-Type": "application/json" };
  if (auth && getToken()) headers.Authorization = `Bearer ${getToken()}`;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 6_000);
  try {
    const response = await fetch(`${url}/api${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
      signal: controller.signal,
    });
    const json = await response.json().catch(() => ({}));
    if (response.status === 401 && auth && getToken()) {
      setToken(null);
      window.dispatchEvent(new Event("fwan:logout"));
    }
    if (!response.ok) throw new ApiError(response.status, json);
    reportSuccess(url);
    return json;
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status >= 500) reportFailure(url);
      throw error;
    }
    reportFailure(url);
    throw new ApiError(0, {
      error: {
        code: error.name === "AbortError" ? "timeout" : "network",
        message: error.name === "AbortError"
          ? "The FWAN server took too long to respond."
          : "Cannot reach the FWAN server. Check your connection or that the backend is running.",
      },
    });
  } finally {
    window.clearTimeout(timer);
  }
}

async function request(method, path, body, { auth = true } = {}) {
  let urls = getCandidateUrls();
  if (!urls.length && getBackendMode() !== "firebase") {
    await refreshBackend();
    urls = getCandidateUrls();
  }
  const activeBaseUrl = getBaseUrl();
  if (activeBaseUrl && urls.includes(activeBaseUrl)) {
    urls = [activeBaseUrl, ...urls.filter((url) => url !== activeBaseUrl)];
  }
  if (!urls.length) {
    throw new ApiError(0, {
      error: { code: "network", message: "Server unavailable, please try again." },
    });
  }

  let lastError;
  for (const url of urls) {
    try {
      return await fetchAt(url, method, path, body, auth);
    } catch (error) {
      lastError = error;
      if (error.status > 0 && error.status < 500) throw error;
    }
  }
  await refreshBackend();
  throw lastError;
}

const get = (path) => request("GET", path);
const post = (path, body = {}) => request("POST", path, body);
const patch = (path, body) => request("PATCH", path, body);
const put = (path, body) => request("PUT", path, body);
const del = (path) => request("DELETE", path);
const qs = (values = {}) => {
  const search = new URLSearchParams(
    Object.entries(values).filter(([, value]) => value !== undefined && value !== ""),
  ).toString();
  return search ? `?${search}` : "";
};

export const toDate = (value) => (value ? new Date(value?.toDate ? value.toDate() : value) : null);

const prices = () => get("/prices").then((response) => response.data);
prices.update = (items, source) => put("/prices", { items, source }).then((response) => response.data ?? response);

export const api = {
  auth: {
    register: (body) => request("POST", "/auth/register", body, { auth: false }),
    login: async (body) => {
      const response = await request("POST", "/auth/login", body, { auth: false });
      setToken(response.token);
      return response;
    },
    logout: () => setToken(null),
    me: () => get("/auth/me").then((response) => response.user),
    verifyEmail: (token) => request("POST", "/auth/verify-email", { token }, { auth: false }),
    claimWithFirebase: (idToken, password) => request("POST", "/auth/claim-with-firebase", { idToken, password }, { auth: false }),
    verifyWithFirebase: (idToken) => request("POST", "/auth/verify-with-firebase", { idToken }, { auth: false }),
    resendVerification: (email) => request("POST", "/auth/resend-verification", { email }, { auth: false }),
    forgotPassword: (email) => request("POST", "/auth/forgot-password", { email }, { auth: false }),
    resetPassword: (token, password) => request("POST", "/auth/reset-password", { token, password }, { auth: false }),
    changePassword: (currentPassword, newPassword) => post("/auth/change-password", { currentPassword, newPassword }),
  },
  users: {
    updateMe: (body) => patch("/users/me", body).then((response) => response.data),
    publicProfile: (id) => get(`/users/${id}/public`).then((response) => response.data),
  },
  uploads: { image: (dataUrl) => post("/uploads/image", { dataUrl }).then((response) => response.data.url) },
  listings: {
    list: (params) => get(`/listings${qs(params)}`),
    mine: () => get("/listings/mine").then((response) => response.data),
    get: (id) => get(`/listings/${id}`).then((response) => response.data),
    create: (body) => post("/listings", body).then((response) => response.data),
    update: (id, body) => patch(`/listings/${id}`, body).then((response) => response.data),
    remove: (id) => del(`/listings/${id}`),
    reviews: (id) => get(`/listings/${id}/reviews`).then((response) => response.data),
    addReview: (id, body) => post(`/listings/${id}/reviews`, body).then((response) => response.data),
  },
  offers: {
    list: (params) => get(`/offers${qs(params)}`).then((response) => response.data),
    get: (id) => get(`/offers/${id}`).then((response) => response.data),
    create: (body) => post("/offers", body).then((response) => response.data),
    accept: (id) => post(`/offers/${id}/accept`).then((response) => response.data),
    reject: (id, reason) => post(`/offers/${id}/reject`, { reason }).then((response) => response.data),
    counter: (id, offerPrice, message) => post(`/offers/${id}/counter`, { offerPrice, message }).then((response) => response.data),
    acceptCounter: (id) => post(`/offers/${id}/accept-counter`).then((response) => response.data),
    cancel: (id) => post(`/offers/${id}/cancel`).then((response) => response.data),
    setDelivery: (id, deliveryStatus) => post(`/offers/${id}/delivery`, { deliveryStatus }).then((response) => response.data),
    confirmReceipt: (id) => post(`/offers/${id}/confirm-receipt`).then((response) => response.data),
  },
  payments: {
    config: () => get("/payments/config").then((response) => response.data),
    initialize: (offerId) => post("/payments/initialize", { offerId }).then((response) => response.data),
    verify: (reference) => get(`/payments/verify/${reference}`).then((response) => response.data),
    mockConfirm: (reference) => post("/payments/mock/confirm", { reference }).then((response) => response.data),
  },
  orders: { list: () => get("/orders").then((response) => response.data) },
  notifications: {
    list: (params) => get(`/notifications${qs(params)}`),
    unread: () => get("/notifications/unread-count").then((response) => response.data.unread),
    read: (id) => patch(`/notifications/${id}/read`, {}),
    readAll: () => post("/notifications/read-all"),
  },
  revenue: {
    summary: (year) => get(`/revenue/summary${qs({ year })}`).then((response) => response.data),
    list: () => get("/revenue").then((response) => response.data),
    add: (body) => post("/revenue", body).then((response) => response.data),
    remove: (id) => del(`/revenue/${id}`),
  },
  admin: {
    stats: () => get("/admin/stats"),
    users: (params) => get(`/admin/users${qs(params)}`),
    setActive: (id, active) => patch(`/admin/users/${id}/active`, { active }),
    payments: () => get("/admin/payments"),
  },
  dashboard: () => get("/dashboard").then((response) => response.data),
  tracking: {
    list: () => get("/tracking").then((response) => response.data),
    get: (orderId) => get(`/tracking/${orderId}`).then((response) => response.data),
    sendLocation: (orderId, lat, lng) => post(`/tracking/${orderId}/location`, { lat, lng }).then((response) => response.data),
    startDemo: (orderId) => post(`/tracking/${orderId}/simulate/start`).then((response) => response.data),
    stopDemo: (orderId) => post(`/tracking/${orderId}/simulate/stop`).then((response) => response.data),
  },
  prices,
  updatePrices: prices.update,
  health: () => request("GET", "/health", undefined, { auth: false }),
};

export function subscribeLive({ onNotification, onTracking, onOpen } = {}) {
  if (!getToken() || typeof window === "undefined") return () => {};
  let source;
  let stopped = false;
  const connect = (baseUrl) => {
    source?.close();
    if (!baseUrl || stopped) return;
    source = new EventSource(`${baseUrl}/api/stream?token=${encodeURIComponent(getToken())}`);
    source.addEventListener("ready", () => onOpen?.());
    source.addEventListener("notification", (event) => onNotification?.(JSON.parse(event.data)));
    source.addEventListener("tracking", (event) => onTracking?.(JSON.parse(event.data)));
  };
  connect(getBaseUrl());
  const unsubscribe = subscribeBackend(({ baseUrl }) => connect(baseUrl));
  return () => {
    stopped = true;
    unsubscribe();
    source?.close();
  };
}

export async function payForOffer(offer, { onSuccess, onCancel, onError } = {}) {
  try {
    const init = await api.payments.initialize(offer.id);
    const finish = async () => {
      try {
        onSuccess?.(await api.payments.verify(init.reference));
      } catch (error) {
        onError?.(error);
      }
    };
    if (init.mode === "mock") {
      if (!window.confirm(`DEMO PAYMENT\n\nPay ₦${Number(init.amount).toLocaleString()} for ${offer.product}?\n(No real money is charged.)`)) return onCancel?.();
      return onSuccess?.(await api.payments.mockConfirm(init.reference));
    }
    if (window.PaystackPop?.prototype?.resumeTransaction) {
      new window.PaystackPop().resumeTransaction(init.accessCode, { onSuccess: finish, onCancel: () => onCancel?.() });
    } else if (init.authorizationUrl) {
      window.location.href = init.authorizationUrl;
    } else {
      throw new Error("Paystack script is not loaded. Use https://js.paystack.co/v2/inline.js in index.html");
    }
  } catch (error) {
    throw error;
  }
}
