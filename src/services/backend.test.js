// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const firebase = vi.hoisted(() => ({
  auth: {
    login: vi.fn(async () => ({ user: { uid: "firebase-user" } })),
    logout: vi.fn(async () => {}),
    currentUser: vi.fn(() => null),
    createAccountWithoutVerification: vi.fn(),
    getExpressMigrationProfile: vi.fn(),
  },
  listings: { list: vi.fn(async () => ({ data: [{ id: "backup", prod: "Backup" }] })) },
  payments: { payForOffer: vi.fn() },
}));
vi.mock("./firebaseProvider", () => firebase);

const json = (body, status = 200) => new Response(JSON.stringify(body), { status });

/** A server that answers /health after `wakeMs`, or never if `down`. */
function server({ wakeMs = 0, down = false, routes = {} } = {}) {
  return vi.fn(async (url) => {
    if (down) throw new TypeError("Failed to fetch");
    const path = url.split("/api")[1];
    if (path === "/health") {
      await new Promise((resolve) => setTimeout(resolve, wakeMs));
      return json({ status: "ok" });
    }
    return routes[path]();
  });
}

async function load(fetchMock) {
  vi.stubGlobal("fetch", fetchMock);
  vi.resetModules();
  return import("./dataService");
}

const loginRoute = { "/auth/login": () => json({ token: "t", user: { id: "main-user", role: "buyer" } }) };

beforeEach(() => {
  vi.stubEnv("VITE_API_URLS", "https://main.test");
  vi.useFakeTimers();
  localStorage.clear();
  vi.clearAllMocks();
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("signing in", () => {
  it("waits for a sleeping server instead of using the backup", async () => {
    const { api, getAuthProvider } = await load(server({ wakeMs: 40_000, routes: loginRoute }));
    const login = api.auth.login("a@b.c", "pw", "buyer");
    await vi.advanceTimersByTimeAsync(41_000);
    expect((await login).user.id).toBe("main-user");
    expect(getAuthProvider()).toBe("express");
    expect(firebase.auth.login).not.toHaveBeenCalled();
  });

  it("does not use the backup when the server is up but a request fails", async () => {
    const { api } = await load(server({ routes: { "/auth/login": () => json({}, 500) } }));
    const login = expect(api.auth.login("a@b.c", "pw", "buyer")).rejects.toMatchObject({ status: 500 });
    await vi.advanceTimersByTimeAsync(1_000);
    await login;
    expect(firebase.auth.login).not.toHaveBeenCalled();
  });

  it("uses the backup when the server is confirmed down", async () => {
    const { api, getAuthProvider } = await load(server({ down: true }));
    await api.auth.login("a@b.c", "pw", "buyer");
    expect(getAuthProvider()).toBe("firebase");
  });

  it("goes to the main server even if an old backup session exists", async () => {
    localStorage.setItem("fwan_session_provider", "firebase");
    const { api, getAuthProvider } = await load(server({ routes: loginRoute }));
    const login = api.auth.login("a@b.c", "pw", "buyer");
    await vi.advanceTimersByTimeAsync(1_000);
    await login;
    expect(getAuthProvider()).toBe("express");
  });
});

describe("leaveBackupSession", () => {
  it("ends an old backup session once the main server answers", async () => {
    localStorage.setItem("fwan_session_provider", "firebase");
    const { leaveBackupSession, getAuthProvider } = await load(server());
    const left = leaveBackupSession();
    await vi.advanceTimersByTimeAsync(1_000);
    expect(await left).toBe(true);
    expect(getAuthProvider()).toBe(null);
    expect(firebase.auth.logout).toHaveBeenCalled();
  });

  it("keeps the backup session while the main server is down", async () => {
    localStorage.setItem("fwan_session_provider", "firebase");
    const { leaveBackupSession, getAuthProvider } = await load(server({ down: true }));
    expect(await leaveBackupSession()).toBe(false);
    expect(getAuthProvider()).toBe("firebase");
  });
});

it("never takes a payment while on the backup", async () => {
  localStorage.setItem("fwan_session_provider", "firebase");
  const { payForOffer } = await load(server({ down: true }));
  const onError = vi.fn();
  await payForOffer({ id: "1" }, { onError });
  expect(onError.mock.calls[0][0].message).toMatch(/main server/);
  expect(firebase.payments.payForOffer).not.toHaveBeenCalled();
});
