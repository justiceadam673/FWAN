import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const COOLDOWN_KEY = "fwan_verification_cooldown_until";

export function getVerificationCooldown() {
  if (typeof sessionStorage === "undefined") return 0;
  const expiresAt = Number(sessionStorage.getItem(COOLDOWN_KEY)) || 0;
  return Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
}

export function startVerificationCooldown() {
  if (typeof sessionStorage !== "undefined") {
    sessionStorage.setItem(COOLDOWN_KEY, String(Date.now() + 60_000));
  }
  return 60;
}

export function clearVerificationCooldown() {
  if (typeof sessionStorage !== "undefined") sessionStorage.removeItem(COOLDOWN_KEY);
}

export function useVerificationCooldown() {
  const [seconds, setSeconds] = useState(getVerificationCooldown);

  useEffect(() => {
    const timer = window.setInterval(() => setSeconds(getVerificationCooldown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return [seconds, setSeconds];
}

export default function VerificationPrompt({
  title = "Check your email",
  message,
  email,
  seconds = 0,
  loading = false,
  onResend,
  signInPath,
  showSpamNote = true,
}) {
  return (
    <section className="w-full rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 text-center sm:p-7" aria-live="polite">
      <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#3D8236]">
        <span aria-hidden="true" className="text-xl">✉</span>
      </div>
      <h2 className="text-xl font-bold text-gray-900">{title}</h2>
      {email && <p className="mt-2 break-all text-sm font-semibold text-gray-800">{email}</p>}
      <p className="mt-3 text-sm leading-relaxed text-gray-700">{message}</p>
      {showSpamNote && <p className="mt-2 text-xs text-gray-500">Check your spam folder.</p>}
      <button
        type="button"
        onClick={onResend}
        disabled={loading || seconds > 0}
        className={`mt-5 w-full rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
          loading || seconds > 0
            ? "cursor-not-allowed bg-gray-200 text-gray-500"
            : "bg-[#3D8236] text-white hover:bg-[#2f6a2a]"
        }`}
      >
        {loading ? "Sending..." : seconds > 0 ? `Resend verification email (${seconds}s)` : "Resend verification email"}
      </button>
      {signInPath && (
        <NavLink to={signInPath} className="mt-4 inline-block text-sm font-semibold text-[#3D8236] hover:underline">
          Back to sign in
        </NavLink>
      )}
    </section>
  );
}
