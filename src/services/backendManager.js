const DEFAULT_URLS = "https://fwanbackend.onrender.com,http://localhost:5000";
const URLS = (import.meta.env.VITE_API_URLS || DEFAULT_URLS)
  .split(",")
  .map((url) => url.trim().replace(/\/$/, ""))
  .filter(Boolean);
const MODE = import.meta.env.VITE_BACKEND_MODE || "auto";
const STORAGE_KEY = "fwan_backend_override";
const HEALTH_INTERVAL = 30_000;
const CIRCUIT_INTERVAL = 60_000;
const breakers = new Map(URLS.map((url) => [url, { failures: 0, downUntil: 0 }]));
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
const state = {
  activeProvider: MODE === "firebase" || override === "firebase" ? "firebase" : "none",
  baseUrl: null,
  wakingUp: false,
};
let refreshPromise;
let started = false;

function emit() {
  listeners.forEach((listener) => listener({ ...state }));
}

function publish(activeProvider, baseUrl = null, wakingUp = false) {
  if (state.activeProvider === activeProvider && state.baseUrl === baseUrl && state.wakingUp === wakingUp) return;
  Object.assign(state, { activeProvider, baseUrl, wakingUp });
  emit();
}

function selectedUrls() {
  if (MODE === "firebase" || override === "firebase") return [];
  if (override === "local") return URLS.filter(isLocalUrl);
  if (override === "primary") return URLS.filter((url) => !isLocalUrl(url));
  return URLS;
}

function isAvailable(url) {
  return (breakers.get(url)?.downUntil || 0) <= Date.now();
}

async function probe(url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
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

export async function refreshBackend() {
  if (MODE === "firebase" || override === "firebase") {
    publish("firebase");
    return { ...state };
  }
  if (refreshPromise) return refreshPromise;

  const urls = selectedUrls().filter(isAvailable);
  if (!urls.length) {
    publish(MODE === "express" ? "none" : "firebase");
    return { ...state };
  }

  publish(state.activeProvider, state.baseUrl, true);
  refreshPromise = (async () => {
    const attempts = urls.map(async (url, index) => ({
      url,
      index,
      healthy: await probe(url, started || index > 0 ? 6_000 : 45_000),
    }));
    const pending = attempts.map((attempt) => attempt.then((result) => {
      if (result.healthy) {
        const earlierAvailable = urls.slice(0, result.index).some((candidate) => state.baseUrl === candidate);
        if (!earlierAvailable) publish(providerFor(result.url), result.url);
      }
      return result;
    }));
    const results = await Promise.all(pending);
    const firstHealthy = results.find((result) => result.healthy);
    if (firstHealthy) publish(providerFor(firstHealthy.url), firstHealthy.url);
    else publish(MODE === "express" ? "none" : "firebase");
    started = true;
    return { ...state };
  })().finally(() => {
    refreshPromise = null;
  });
  return refreshPromise;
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

export function getCandidateUrls() {
  return selectedUrls().filter(isAvailable);
}

export function subscribe(listener) {
  listeners.add(listener);
  listener({ ...state });
  return () => listeners.delete(listener);
}

export function reportSuccess(url) {
  const breaker = breakers.get(url);
  if (breaker) Object.assign(breaker, { failures: 0, downUntil: 0 });
}

export function reportFailure(url) {
  const breaker = breakers.get(url);
  if (!breaker) return;
  breaker.failures += 1;
  if (breaker.failures >= 2) {
    breaker.downUntil = Date.now() + CIRCUIT_INTERVAL;
    breaker.failures = 0;
    void refreshBackend();
  }
}

if (typeof window !== "undefined") {
  window.addEventListener("online", () => void refreshBackend());
  window.addEventListener("offline", () => void refreshBackend());
  void refreshBackend();
  window.setInterval(() => void refreshBackend(), HEALTH_INTERVAL);
}
