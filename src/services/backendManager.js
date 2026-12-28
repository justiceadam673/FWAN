const DEFAULT_URLS = import.meta.env.DEV
  ? "https://fwanbackend.onrender.com,http://localhost:5000"
  : "https://fwanbackend.onrender.com";
const URLS = (import.meta.env.VITE_API_URLS || DEFAULT_URLS)
  .split(",")
  .map((url) => url.trim().replace(/\/$/, ""))
  .filter(Boolean);
const MODE = import.meta.env.VITE_BACKEND_MODE || "auto";
const STORAGE_KEY = "fwan_backend_override";
const HEALTH_INTERVAL = 30_000;
// The hosted API sleeps when idle and can need up to a minute to start.
const WAKE_TIMEOUT = 75_000;
const LOCAL_TIMEOUT = 4_000;
const FAILURES_BEFORE_RECHECK = 2;
const failures = new Map(URLS.map((url) => [url, 0]));
const listeners = new Set();

function isLocalUrl(url) {
  try {
    return /localhost|127\.0\.0\.1/.test(new URL(url).hostname);
  } catch {
    return false;
  }
}

function readOverride() {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const queryValue = params.get("backend");
  if (["local", "primary", "firebase"].includes(queryValue)) {
    window.sessionStorage.setItem(STORAGE_KEY, queryValue);
    return queryValue;
  }
  const savedValue = window.sessionStorage.getItem(STORAGE_KEY);
  return ["local", "primary", "firebase"].includes(savedValue) ? savedValue : null;
}

const override = readOverride();
const forcedFirebase = MODE === "firebase" || override === "firebase";
const state = {
  activeProvider: forcedFirebase ? "firebase" : "none",
  baseUrl: null,
  wakingUp: false,
};
let refreshPromise;

function publish(activeProvider, baseUrl = null, wakingUp = false) {
  if (state.activeProvider === activeProvider && state.baseUrl === baseUrl && state.wakingUp === wakingUp) return;
  Object.assign(state, { activeProvider, baseUrl, wakingUp });
  listeners.forEach((listener) => listener({ ...state }));
}

function selectedUrls() {
  if (forcedFirebase) return [];
  if (override === "local") return URLS.filter(isLocalUrl);
  if (override === "primary") return URLS.filter((url) => !isLocalUrl(url));
  return URLS;
}

async function probe(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), isLocalUrl(url) ? LOCAL_TIMEOUT : WAKE_TIMEOUT);
  try {
    const response = await fetch(`${url}/api/health`, { signal: controller.signal });
    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function providerFor(url) {
  return isLocalUrl(url) ? "express-offline" : "express-primary";
}

/**
 * Checks which server is up. While the hosted API is starting, this stays
 * pending, so callers that await it never mistake "asleep" for "down".
 */
export async function refreshBackend() {
  if (forcedFirebase) {
    publish("firebase");
    return { ...state };
  }
  if (refreshPromise) return refreshPromise;

  const urls = selectedUrls();
  if (!urls.length) {
    publish(MODE === "express" ? "none" : "firebase");
    return { ...state };
  }

  if (!state.baseUrl) publish(state.activeProvider, null, true);
  refreshPromise = (async () => {
    const results = await Promise.all(urls.map(async (url) => ({ url, healthy: await probe(url) })));
    const healthy = results.find((result) => result.healthy);
    if (healthy) {
      failures.set(healthy.url, 0);
      publish(providerFor(healthy.url), healthy.url);
    } else {
      publish(MODE === "express" ? "none" : "firebase");
    }
    return { ...state };
  })().finally(() => {
    refreshPromise = null;
  });
  return refreshPromise;
}

/** Resolves to the server address, waiting for it to wake up if needed. */
export async function waitForBackend() {
  if (!state.baseUrl) await refreshBackend();
  return state.baseUrl;
}

export function getBaseUrl() {
  return state.baseUrl;
}

export function getBackendState() {
  return { ...state };
}

export function getBackendMode() {
  return MODE;
}

export function getBackendOverride() {
  return override;
}

export function subscribe(listener) {
  listeners.add(listener);
  listener({ ...state });
  return () => listeners.delete(listener);
}

export function reportSuccess(url) {
  failures.set(url, 0);
}

export function reportFailure(url) {
  const count = (failures.get(url) || 0) + 1;
  failures.set(url, count);
  if (count >= FAILURES_BEFORE_RECHECK) {
    failures.set(url, 0);
    void refreshBackend();
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("online", () => void refreshBackend());
  window.addEventListener("offline", () => void refreshBackend());
  void refreshBackend();
  window.setInterval(() => {
    if (!document.hidden) void refreshBackend();
  }, HEALTH_INTERVAL);
}
