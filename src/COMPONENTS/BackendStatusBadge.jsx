import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { getBackendState, subscribe } from "../services/backendManager";
import { getToken } from "../services/api";

const labels = {
  "express-primary": "Online (Server)",
  "express-offline": "Offline demo server",
  firebase: "Backup (Firebase)",
  none: "No connection",
};

export default function BackendStatusBadge() {
  const [backend, setBackend] = useState(getBackendState());
  const previousProvider = useRef(backend.activeProvider);

  useEffect(() => subscribe((next) => {
    setBackend(next);
    if (previousProvider.current !== next.activeProvider && (getToken() || localStorage.getItem("fwan_session_provider"))) {
      toast.info(`Connection switched to ${labels[next.activeProvider] || "No connection"}.`);
    }
    previousProvider.current = next.activeProvider;
  }), []);

  const label = backend.wakingUp
    ? "Server is waking up, this can take up to a minute"
    : labels[backend.activeProvider] || "Connecting...";
  const color = backend.activeProvider === "express-primary" || backend.activeProvider === "express-offline"
    ? "bg-emerald-100 text-emerald-800"
    : backend.activeProvider === "firebase"
      ? "bg-amber-100 text-amber-800"
      : "bg-gray-100 text-gray-700";

  return (
    <span
      className={`inline-flex max-w-full items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${color}`}
      title={label}
      aria-live="polite"
    >
      <span className={`h-2 w-2 shrink-0 rounded-full ${backend.wakingUp ? "animate-pulse bg-amber-500" : "bg-current"}`} />
      <span className="sr-only truncate sm:not-sr-only">{label}</span>
    </span>
  );
}
