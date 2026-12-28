import * as firebase from "./firebaseProvider";
import { api as expressApi, ApiError, payForOffer as expressPayForOffer, subscribeLive } from "./api";
import { getToken, setToken } from "./api";
import {
  getBackendMode,
  getBackendState,
  getBackendOverride,
  refreshBackend,
  subscribe as subscribeBackend,
} from "./backendManager";

const SESSION_KEY = "fwan_session_provider";
const EMAIL_KEY = "fwan_session_email";

function sessionProvider() {
  if (typeof localStorage === "undefined") return null;
  const provider = localStorage.getItem(SESSION_KEY);
  if (provider) return provider;
  if (getToken()) {
    localStorage.setItem(SESSION_KEY, "express");
    return "express";
  }
  return null;
}

function setSessionProvider(provider, email) {
  if (typeof localStorage === "undefined") return;
  if (!provider) {
    localStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(EMAIL_KEY);
    return;
  }
  localStorage.setItem(SESSION_KEY, provider);
  if (email) localStorage.setItem(EMAIL_KEY, email.toLowerCase());
}

function hasMatchingFirebaseIdentity() {
  const email = localStorage.getItem(EMAIL_KEY);
  const user = firebase.auth.currentUser();
  return Boolean(user && email && user.email?.toLowerCase() === email);
}

function canFallback(error) {
  return error?.status === 0 || error?.status >= 500 || error?.code === "network" || error?.code === "timeout";
}

function unavailableError() {
  return new ApiError(0, {
    error: { code: "network", message: "Server unavailable, please try again." },
  });
}

async function adminRequest(call) {
  try {
    return await call();
  } catch (error) {
    if (canFallback(error)) {
      throw new ApiError(0, {
        error: { code: "admin_server_unavailable", message: "Admin tools need the main server." },
      });
    }
    throw error;
  }
}

function normalizeListing(item) {
  if (!item) return item;
  const id = item.id || item._id;
  const product = item.product || item.prod || "";
  const rawQuantity = item.remainingQuantity ?? item.quantity;
  const quantity = typeof rawQuantity === "number" || /^\d+(\.\d+)?$/.test(String(rawQuantity || ""))
    ? `${rawQuantity} ${item.unit || "kg"}`
    : rawQuantity;
  return {
    ...item,
    id,
    uid: item.uid || item.userId || item.farmerId,
    userId: item.userId || item.uid || item.farmerId,
    product,
    prod: item.prod || product,
    quantity,
    price: Number(String(item.price ?? 0).replace(/[^0-9.-]/g, "")) || 0,
  };
}

function normalizeOffer(item) {
  if (!item) return item;
  const id = item.id || item._id || item.docId;
  return {
    ...item,
    id,
    docId: item.docId || id,
    uid: item.uid || item.buyerId || item.farmerId,
    product: item.product || item.prod || "",
    prod: item.prod || item.product || "",
    offerPrice: Number(item.offerPrice) || 0,
    quantity: Number(item.quantity) || 0,
    totalValue: Number(item.totalValue) || 0,
    date: item.date || item.timestamp || item.createdAt || null,
  };
}

function normalizeList(result, normalizer) {
  if (Array.isArray(result)) return result.map(normalizer);
  if (Array.isArray(result?.data)) return { ...result, data: result.data.map(normalizer) };
  return result;
}

async function invoke(expressCall, firebaseCall, { allowUnauthenticatedFallback = true } = {}) {
  const mode = getBackendMode();
  const forcedFirebase = mode === "firebase" || getBackendOverride() === "firebase";
  const stickyProvider = sessionProvider();
  if (forcedFirebase) return firebaseCall();
  if (mode === "express") return expressCall();
  if (stickyProvider === "firebase") return firebaseCall();

  try {
    return await expressCall();
  } catch (error) {
    if (!canFallback(error)) throw error;
    // Use the backup only when the main server is confirmed down. A slow or
    // failed request must not move someone to a separate database.
    const { baseUrl } = await refreshBackend();
    if (baseUrl) throw error;
    if (stickyProvider === "express" && !hasMatchingFirebaseIdentity()) throw unavailableError();
    if (!allowUnauthenticatedFallback && !hasMatchingFirebaseIdentity()) throw unavailableError();
    return firebaseCall();
  }
}

const firebaseCredentialCodes = new Set([
  "auth/invalid-credential",
  "auth/invalid-login-credentials",
  "auth/user-not-found",
  "auth/wrong-password",
]);

function isFirebaseCredentialError(error) {
  return firebaseCredentialCodes.has(error?.code);
}

function incorrectCredentialsError() {
  return new ApiError(401, { error: { code: "invalid_credentials", message: "Incorrect email or password." } });
}

async function retryExpressLogin(credentials, role) {
  return expressApi.auth.login({ ...credentials, role });
}

async function expressLogin(credentials, role) {
  let accountConnected = false;
  try {
    let response;
    try {
      response = await expressApi.auth.login({ ...credentials, role });
    } catch (loginError) {
      if (loginError.code === "password_setup_required") {
        let firebaseSession;
        try {
          firebaseSession = await firebase.auth.signInExpressFirebase(credentials.email, credentials.password);
        } catch (error) {
          if (isFirebaseCredentialError(error)) throw incorrectCredentialsError();
          throw error;
        }

        try {
          await expressApi.auth.claimWithFirebase(firebaseSession.idToken, credentials.password);
        } catch (claimError) {
          if (claimError.status !== 409) {
            if (claimError.status === 400) claimError.message = `${claimError.message} Use Forgot password if you need to reset it.`;
            if (claimError.status === 401) claimError.message = "Firebase sign-in expired. Please try again.";
            if (claimError.status === 404) claimError.message = "No Express account matches this Firebase email.";
            if (claimError.status === 502) claimError.message = "Firebase is temporarily unavailable. Please try again shortly.";
            if (claimError.status === 0) claimError.message = "Could not reach the server. Check your connection and try again.";
            throw claimError;
          }
        }

        response = await retryExpressLogin(credentials, role);
        accountConnected = true;
      } else if (loginError.status === 401) {
        let migration;
        try {
          migration = await firebase.auth.getExpressMigrationProfile(credentials.email, credentials.password, role);
        } catch (error) {
          if (isFirebaseCredentialError(error)) throw incorrectCredentialsError();
          throw error;
        }

        try {
          await expressApi.auth.register({ ...migration.profile, password: credentials.password });
        } catch (error) {
          if (error.status === 409) throw incorrectCredentialsError();
          throw error;
        }
        response = await retryExpressLogin(credentials, role);
      } else {
        throw loginError;
      }
    }

    setSessionProvider("express", credentials.email);
    return accountConnected ? { ...response, accountConnected: true } : response;
  } finally {
    await firebase.auth.logout().catch(() => {});
  }
}

async function expressRegister(data) {
  let firebaseUser;
  try {
    firebaseUser = await firebase.auth.createAccountWithoutVerification(data);
  } catch (error) {
    if (error?.code === "auth/email-already-in-use") {
      throw new ApiError(409, {
        error: { code: "firebase_email_exists", message: "This email already has an account. Please sign in instead." },
      });
    }
    console.info("Firebase account creation was unavailable.", error?.code || "unknown");
  }

  let response;
  try {
    response = await expressApi.auth.register(data);
  } catch (error) {
    if (firebaseUser?.uid) await firebase.auth.rollbackExpressRegistration(firebaseUser.uid);
    throw error;
  }

  if (response.token) setToken(response.token);
  setSessionProvider("express", data.email);
  await firebase.auth.logout().catch(() => {});
  return response;
}

const auth = {
  register: (data) => {
    setSessionProvider(null);
    const registration = { name: data.name, email: data.email, phone: data.phone, password: data.password, role: data.role };
    return invoke(
      () => expressRegister(registration),
      () => firebase.auth.createAccountWithoutVerification(registration).then((user) => {
        setSessionProvider("firebase", registration.email);
        return user;
      }),
    );
  },
  login: (email, password, role) => {
    const credentials = typeof email === "object" ? email : { email, password, role };
    setSessionProvider(null);
    return invoke(
      () => expressLogin({ email: credentials.email, password: credentials.password }, credentials.role || role),
      () => firebase.auth.login(credentials.email, credentials.password, credentials.role || role).then((response) => {
      setSessionProvider("firebase", credentials.email);
      return response;
      }),
    );
  },
  loginAdmin: async ({ email, password }) => {
    const response = await expressApi.auth.login({ email, password, role: "admin" });
    setSessionProvider("express", email);
    return response;
  },
  logoutAdmin: () => {
    expressApi.auth.logout();
    setSessionProvider(null);
  },
  logout: async () => {
    expressApi.auth.logout();
    try { await firebase.auth.logout(); } catch (error) { console.info("Firebase sign-out was unavailable.", error); }
    setSessionProvider(null);
  },
  me: () => invoke(() => expressApi.auth.me(), () => firebase.auth.me(), { allowUnauthenticatedFallback: false }),
  verifyEmail: (token) => invoke(() => expressApi.auth.verifyEmail(token), () => Promise.reject(new Error("Firebase email-link verification is not supported here."))),
  resendVerification: (email) => invoke(() => expressApi.auth.resendVerification(email), () => Promise.reject(new Error("Firebase verification email is sent during registration."))),
  forgotPassword: (email) => invoke(() => expressApi.auth.forgotPassword(email), () => firebase.auth.forgotPassword(email)),
  resetPassword: (token, password) => invoke(() => expressApi.auth.resetPassword(token, password), () => Promise.reject(new Error("Firebase password reset links are handled by Firebase."))),
  changePassword: (currentPassword, newPassword) => invoke(() => expressApi.auth.changePassword(currentPassword, newPassword), () => Promise.reject(new Error("Use Firebase's password update flow while on the Firebase provider."))),
};

const listings = {
  list: async (params) => normalizeList(await invoke(() => expressApi.listings.list(params), () => firebase.listings.list(params)), normalizeListing),
  mine: async () => normalizeList(await invoke(() => expressApi.listings.mine(), () => firebase.listings.mine()), normalizeListing),
  get: async (id) => normalizeListing(await invoke(() => expressApi.listings.get(id), () => firebase.listings.get(id))),
  create: async (body) => normalizeListing(await invoke(() => expressApi.listings.create(body), () => firebase.listings.create(body))),
  update: async (id, body) => normalizeListing(await invoke(() => expressApi.listings.update(id, body), () => firebase.listings.update(id, body))),
  remove: (id) => invoke(() => expressApi.listings.remove(id), () => firebase.listings.remove(id)),
  reviews: (id) => invoke(() => expressApi.listings.reviews(id), () => firebase.listings.reviews(id)),
  addReview: (id, body) => invoke(() => expressApi.listings.addReview(id, body), () => firebase.listings.addReview(id, body)),
};

const offers = {
  list: async (params) => normalizeList(await invoke(() => expressApi.offers.list(params), () => firebase.offers.list(params), { allowUnauthenticatedFallback: false }), normalizeOffer),
  get: async (id) => normalizeOffer(await invoke(() => expressApi.offers.get(id), () => firebase.offers.get(id), { allowUnauthenticatedFallback: false })),
  create: (body) => {
    const offer = {
      listingId: body.listingId,
      quantity: Number(body.quantity),
      offerPrice: Number(body.offerPrice),
      deliveryDate: body.deliveryDate,
      deliveryLocation: body.deliveryLocation,
      messageToFarmer: body.messageToFarmer,
    };
    return invoke(() => expressApi.offers.create(offer), () => firebase.offers.create(offer), { allowUnauthenticatedFallback: false }).then(normalizeOffer);
  },
  accept: (id) => invoke(() => expressApi.offers.accept(id), () => firebase.offers.accept(id), { allowUnauthenticatedFallback: false }),
  reject: (id, reason) => invoke(() => expressApi.offers.reject(id, reason), () => firebase.offers.reject(id, reason), { allowUnauthenticatedFallback: false }),
  counter: (id, price, message) => invoke(() => expressApi.offers.counter(id, price, message), () => firebase.offers.counter(id, price, message), { allowUnauthenticatedFallback: false }),
  acceptCounter: (id) => invoke(() => expressApi.offers.acceptCounter(id), () => firebase.offers.acceptCounter(id), { allowUnauthenticatedFallback: false }),
  cancel: (id) => invoke(() => expressApi.offers.cancel(id), () => firebase.offers.cancel(id), { allowUnauthenticatedFallback: false }),
  setDelivery: (id, status) => invoke(() => expressApi.offers.setDelivery(id, status), () => firebase.offers.setDelivery(id, status), { allowUnauthenticatedFallback: false }),
  confirmReceipt: (id) => invoke(() => expressApi.offers.confirmReceipt(id), () => firebase.offers.confirmReceipt(id), { allowUnauthenticatedFallback: false }),
};

const payments = {
  config: () => invoke(() => expressApi.payments.config(), () => firebase.payments.config()),
  initialize: (id) => invoke(() => expressApi.payments.initialize(id), () => Promise.reject(new Error("Firebase payments use the existing Paystack pop-up."))),
  verify: (reference) => invoke(() => expressApi.payments.verify(reference), () => Promise.reject(new Error("Firebase payments are confirmed by the existing Paystack pop-up."))),
  mockConfirm: (reference) => invoke(() => expressApi.payments.mockConfirm(reference), () => Promise.reject(new Error("Mock payments are only available on the Express backend."))),
};

const notifications = {
  list: (params) => invoke(() => expressApi.notifications.list(params), () => firebase.notifications.list(params)),
  unread: () => invoke(() => expressApi.notifications.unread(), () => firebase.notifications.unread()),
  read: (id) => invoke(() => expressApi.notifications.read(id), () => firebase.notifications.read(id)),
  readAll: () => invoke(() => expressApi.notifications.readAll(), () => firebase.notifications.readAll()),
};

const revenue = {
  summary: (year) => invoke(() => expressApi.revenue.summary(year), () => firebase.revenue.summary(year)),
  list: () => invoke(() => expressApi.revenue.list(), () => firebase.revenue.list()),
  add: (body) => invoke(() => expressApi.revenue.add(body), () => firebase.revenue.add(body)),
  remove: (id) => invoke(() => expressApi.revenue.remove(id), () => firebase.revenue.remove(id)),
};

const users = {
  updateMe: (body) => invoke(() => expressApi.users.updateMe(body), () => firebase.profile.updateMe(body), { allowUnauthenticatedFallback: false }),
  publicProfile: (id) => invoke(() => expressApi.users.publicProfile(id), () => firebase.profile.publicProfile(id)),
};

const tracking = {
  list: () => invoke(() => expressApi.tracking.list(), () => firebase.tracking.list(), { allowUnauthenticatedFallback: false }),
  get: (id) => invoke(() => expressApi.tracking.get(id), () => firebase.tracking.get(id), { allowUnauthenticatedFallback: false }),
  sendLocation: (id, lat, lng) => invoke(() => expressApi.tracking.sendLocation(id, lat, lng), () => firebase.tracking.sendLocation(id, lat, lng), { allowUnauthenticatedFallback: false }),
  startDemo: (id) => invoke(() => expressApi.tracking.startDemo(id), () => firebase.tracking.startDemo(id), { allowUnauthenticatedFallback: false }),
  stopDemo: (id) => invoke(() => expressApi.tracking.stopDemo(id), () => firebase.tracking.stopDemo(id), { allowUnauthenticatedFallback: false }),
};

const uploads = {
  image: (dataUrl) => invoke(() => expressApi.uploads.image(dataUrl), () => firebase.uploads.image(dataUrl)),
};

const admin = {
  stats: () => adminRequest(() => expressApi.admin.stats()),
  users: (params) => adminRequest(() => expressApi.admin.users(params)),
  setActive: (id, active) => adminRequest(() => expressApi.admin.setActive(id, active)),
  payments: () => adminRequest(() => expressApi.admin.payments()),
  listings: (params) => adminRequest(() => expressApi.listings.list(params)),
  deleteListing: (id) => adminRequest(() => expressApi.listings.remove(id)),
  offers: (params) => adminRequest(() => expressApi.offers.list(params)),
  orders: () => adminRequest(() => expressApi.orders.list()),
  prices: () => adminRequest(() => expressApi.prices()),
  updatePrices: (items, source) => adminRequest(() => expressApi.prices.update(items, source)),
  changePassword: (currentPassword, newPassword) => adminRequest(() => expressApi.auth.changePassword(currentPassword, newPassword)),
  forgotPassword: (email) => adminRequest(() => expressApi.auth.forgotPassword(email)),
};

export const api = {
  auth,
  admin,
  users,
  uploads,
  listings,
  offers,
  payments,
  orders: { list: () => invoke(() => expressApi.orders.list(), async () => (await firebase.offers.list({ status: "Paid,Completed" }))) },
  notifications,
  revenue,
  dashboard: () => invoke(() => expressApi.dashboard(), () => firebase.dashboard.dashboard(), { allowUnauthenticatedFallback: false }),
  tracking,
  prices: () => invoke(() => expressApi.prices(), () => firebase.dashboard.prices()),
  health: () => invoke(() => expressApi.health(), async () => ({ provider: "firebase" })),
};

/**
 * Ends a backup (Firebase) session left over from an earlier visit once the
 * main server is reachable. Returns true if someone has to sign in again.
 */
export async function leaveBackupSession() {
  if (getBackendMode() !== "auto" || getBackendOverride() === "firebase") return false;
  if (sessionProvider() !== "firebase") return false;
  const { baseUrl } = await refreshBackend();
  if (!baseUrl || sessionProvider() !== "firebase") return false;
  setSessionProvider(null);
  await firebase.auth.logout().catch(() => {});
  return true;
}

export const dataService = api;
export { ApiError, getBackendState, getBackendMode, refreshBackend };
export const setAuthProvider = setSessionProvider;
export const getAuthProvider = sessionProvider;
export async function payForOffer(offer, callbacks) {
  try {
    return await invoke(
      () => expressPayForOffer(offer, callbacks),
      () => Promise.reject(new Error("Payments need the main server. Please try again in a few minutes.")),
      { allowUnauthenticatedFallback: false },
    );
  } catch (error) {
    callbacks?.onError?.(error);
  }
}

export function subscribeLiveData({ area, args = [], onChange, onOpen } = {}) {
  let activeProvider = getBackendState().activeProvider;
  let unsubscribeProvider = () => {};
  let timer;
  let connectedTo;
  let stopped = false;
  const fetcher = async () => {
    if (area === "offers") return api.offers.list(...args);
    if (area === "listings") return api.listings.mine(...args);
    if (area === "notifications") return api.notifications.list(...args);
    if (area === "tracking") return api.tracking.list(...args);
    if (area === "dashboard") return api.dashboard();
    return null;
  };
  const refresh = async () => {
    try { onChange?.(await fetcher()); } catch (error) { onChange?.(null, error); }
  };
  const connect = (provider) => {
    const target = `${provider.activeProvider}|${provider.baseUrl || ""}`;
    if (target === connectedTo) return;
    connectedTo = target;
    unsubscribeProvider();
    if (timer) window.clearInterval(timer);
    timer = undefined;
    activeProvider = provider.activeProvider;
    if (stopped) return;
    if (activeProvider === "firebase") {
      const subscribeFirebase = {
        offers: firebase.offers.subscribe,
        listings: firebase.listings.subscribe,
        notifications: firebase.notifications.subscribe,
        tracking: firebase.tracking.subscribe,
      }[area];
      unsubscribeProvider = subscribeFirebase
        ? subscribeFirebase((data) => onChange?.(data))
        : () => {};
    } else if (activeProvider.startsWith("express")) {
      unsubscribeProvider = subscribeLive({
        onNotification: refresh,
        onTracking: refresh,
        onOpen,
      });
      void refresh();
      timer = window.setInterval(refresh, 30_000);
    }
  };
  const unsubscribeManager = subscribeBackend(connect);
  return () => {
    stopped = true;
    unsubscribeManager();
    unsubscribeProvider();
    if (timer) window.clearInterval(timer);
  };
}
