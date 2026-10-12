import { useState } from "react";
import { Icon } from "@iconify/react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { useAuth } from "../../../context/HybridAuthContext";
import { api } from "../../../services/dataService";

export default function AdminSignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const navigate = useNavigate();
  const { signInAdmin } = useAuth();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      await signInAdmin(email.trim(), password);
      toast.success("Signed in to the administrator console.");
      navigate("/adminoverview");
    } catch (error) {
      const message = error.status === 401
        ? "Incorrect email or password."
        : error.status === 403
          ? "This account is not an administrator."
          : error.status === 0 || error.code === "network" || error.code === "timeout"
            ? "Server is waking up, please wait..."
            : error.message || "Could not sign in. Please try again.";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async (event) => {
    event.preventDefault();
    setResetLoading(true);
    try {
      await api.admin.forgotPassword(email.trim());
      toast.success("If that email is registered, a reset link has been sent.");
      setShowReset(false);
    } catch (error) {
      toast.error(error.message || "Could not request a password reset.");
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 p-4 font-[Poppins] md:p-8">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#3D8236]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-emerald-400/10 blur-[120px]" />
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative grid min-h-[600px] w-full max-w-[1000px] overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-2xl lg:grid-cols-12"
      >
        <aside className="relative hidden flex-col justify-between overflow-hidden bg-[#17231b] p-10 text-white lg:col-span-5 lg:flex">
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "linear-gradient(135deg, transparent 0%, #3D8236 100%)" }} />
          <div className="relative flex h-full flex-col justify-between">
            <NavLink to="/role" aria-label="Back to role selection" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20">
              <Icon icon="ic:round-arrow-back" width={22} height={22} />
            </NavLink>
            <div>
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-emerald-100">
                <Icon icon="lucide:shield-check" width={34} height={34} />
              </div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-emerald-200">FWAN Operations</p>
              <h1 className="text-3xl font-bold leading-tight">Administrator sign in</h1>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">Manage FWAN users, listings and payments.</p>
            </div>
          </div>
        </aside>

        <div className="flex items-center p-6 sm:p-10 lg:col-span-7 lg:p-14">
          <div className="mx-auto w-full max-w-md">
            <div className="mb-8 flex items-center justify-between lg:hidden">
              <NavLink to="/role" aria-label="Back to role selection" className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-700">
                <Icon icon="ic:round-arrow-back" width={21} height={21} />
              </NavLink>
              <span className="flex items-center gap-2 text-sm font-semibold text-[#3D8236]"><Icon icon="lucide:shield-check" width={18} /> Administrator</span>
            </div>
            <div className="mb-8">
              <p className="mb-2 hidden text-xs font-semibold uppercase tracking-wider text-[#3D8236] lg:block">Secure access</p>
              <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">Administrator sign in</h2>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">Manage FWAN users, listings and payments.</p>
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <label className="block">
                <span className="mb-2 block text-xs font-semibold uppercase tracking-wider text-gray-700">Email address</span>
                <span className="relative flex items-center">
                  <Icon icon="lucide:mail" className="pointer-events-none absolute left-4 text-gray-400" width={18} />
                  <input type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="admin@example.com" className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition focus:border-[#3D8236] focus:bg-white focus:ring-2 focus:ring-[#3D8236]/20" />
                </span>
              </label>
              <label className="block">
                <span className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-gray-700">
                  Password
                  <button type="button" onClick={() => email ? setShowReset(true) : toast.warn("Enter your email first.")} className="normal-case tracking-normal text-[#3D8236] hover:underline">Forgot password?</button>
                </span>
                <span className="relative flex items-center">
                  <Icon icon="lucide:lock" className="pointer-events-none absolute left-4 text-gray-400" width={18} />
                  <input type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-12 text-sm text-gray-900 outline-none transition focus:border-[#3D8236] focus:bg-white focus:ring-2 focus:ring-[#3D8236]/20" />
                  <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-4 text-gray-400 hover:text-gray-700"><Icon icon={showPassword ? "lucide:eye-off" : "lucide:eye"} width={18} /></button>
                </span>
              </label>
              <button type="submit" disabled={loading} className="mt-2 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#3D8236] py-3.5 font-semibold text-white shadow-lg shadow-[#3D8236]/20 transition hover:bg-[#2f6a2a] disabled:cursor-not-allowed disabled:bg-gray-400 disabled:shadow-none">
                {loading && <Icon icon="lucide:loader-circle" className="animate-spin" width={19} />}
                {loading ? "Signing in..." : "Sign in"}
              </button>
            </form>
          </div>
        </div>
      </motion.section>

      <AnimatePresence>
        {showReset && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <motion.form onSubmit={handleReset} initial={{ opacity: 0, y: 16, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16 }} className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl">
              <div className="mb-4 flex items-center justify-between"><h2 className="text-lg font-bold text-gray-900">Reset password</h2><button type="button" onClick={() => setShowReset(false)} aria-label="Close" className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"><Icon icon="lucide:x" width={19} /></button></div>
              <p className="mb-5 break-all text-sm text-gray-600">Send a recovery link to {email}.</p>
              <div className="flex justify-end gap-3"><button type="button" disabled={resetLoading} onClick={() => setShowReset(false)} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50">Cancel</button><button type="submit" disabled={resetLoading} className="rounded-xl bg-[#3D8236] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2f6a2a] disabled:opacity-60">{resetLoading ? "Sending..." : "Send recovery link"}</button></div>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
