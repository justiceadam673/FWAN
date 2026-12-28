import { useState } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "framer-motion";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/HybridAuthContext";
import logo from "../assets/img/fwan.png";

const navItems = [
  { path: "/adminoverview", label: "Overview", icon: "mage:dashboard-2" },
  { path: "/adminusers", label: "Users", icon: "lucide:users" },
  { path: "/adminlistings", label: "Listings", icon: "solar:clipboard-outline" },
  { path: "/adminorders", label: "Offers and orders", icon: "lucide:shopping-bag" },
  { path: "/adminpayments", label: "Payments review", icon: "lucide:badge-alert" },
  { path: "/adminprices", label: "Market prices", icon: "lucide:chart-no-axes-combined" },
];

export default function AdminLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmSignOut, setConfirmSignOut] = useState(false);
  const { user, signOutAdmin } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const displayName = user?.name || user?.displayName || user?.email || "Administrator";

  const handleSignOut = async () => {
    try {
      await signOutAdmin();
      toast.success("Signed out.");
      navigate("/adminsignin", { replace: true });
    } catch (error) {
      toast.error(error.message || "Could not sign out.");
    } finally {
      setConfirmSignOut(false);
    }
  };

  const sidebar = (
    <div className="flex h-full flex-col justify-between overflow-y-auto bg-deep px-4 py-6 text-white">
      <div>
        <div className="mb-8 flex items-center justify-between">
          <NavLink to="/adminoverview" onClick={() => setDrawerOpen(false)} aria-label="FWAN admin overview">
            <img src={logo} alt="FWAN" className="h-10 w-auto object-contain brightness-0 invert" />
          </NavLink>
          <button type="button" onClick={() => setDrawerOpen(false)} className="rounded-lg p-2 text-white hover:bg-deep-raised md:hidden" aria-label="Close menu"><Icon icon="lucide:x" width={20} /></button>
        </div>
        <nav className="space-y-1.5">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} onClick={() => setDrawerOpen(false)} className={({ isActive }) => `relative isolate flex min-h-12 items-center gap-3 rounded-full px-4 font-semibold transition-colors duration-300 ${isActive ? "text-ink" : "text-white/85 hover:text-zest"}`}>
              {({ isActive }) => <>
              {isActive && <motion.span layoutId="admin-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-0 -z-10 rounded-full bg-zest" />}
              <Icon icon={item.icon} width={19} height={19} />
              <span>{item.label}</span>
              </>}
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/15 pt-4">
        <NavLink to="/adminprofile" onClick={() => setDrawerOpen(false)} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-deep-raised">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-zest text-ink"><Icon icon="lucide:shield-check" width={21} /></span>
          <span className="min-w-0"><span className="block truncate text-sm font-semibold">{displayName}</span><span className="block text-xs text-white/75">Administrator</span></span>
        </NavLink>
        <button type="button" onClick={() => setConfirmSignOut(true)} className="mt-2 flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium text-white/85 transition hover:bg-deep-raised"><Icon icon="lucide:log-out" width={19} />Sign out</button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen min-h-screen w-full overflow-hidden bg-canvas text-gray-900">
      <aside className="hidden w-64 shrink-0 overflow-hidden rounded-[2rem] bg-deep md:m-3 md:mr-0 md:block">{sidebar}</aside>
      <AnimatePresence>
        {drawerOpen && <>
          <motion.button type="button" aria-label="Close navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawerOpen(false)} className="fixed inset-0 z-40 bg-black/40 md:hidden" />
          <motion.aside initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", stiffness: 320, damping: 32 }} className="fixed inset-y-0 left-0 z-50 w-[min(20rem,86vw)] bg-white shadow-2xl md:hidden">{sidebar}</motion.aside>
        </>}
      </AnimatePresence>
      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between bg-canvas px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" onClick={() => setDrawerOpen(true)} aria-label="Open navigation" className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"><Icon icon="lucide:menu" width={21} /></button>
            <span className="truncate font-display text-base font-bold tracking-tight sm:text-lg">Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <NavLink to="/adminprofile" className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-left hover:bg-gray-50">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-zest text-ink"><Icon icon="lucide:user-round" width={19} /></span>
              <span className="hidden max-w-40 truncate text-sm font-medium text-gray-700 sm:inline">{displayName}</span>
              <Icon icon="lucide:chevron-down" width={15} className="hidden text-gray-400 sm:block" />
            </NavLink>
            <button type="button" onClick={() => setConfirmSignOut(true)} aria-label="Sign out" title="Sign out" className="rounded-xl p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"><Icon icon="lucide:log-out" width={19} /></button>
          </div>
        </header>
        <main className="min-h-0 flex-1 overflow-y-auto"><div key={pathname} className="animate-page"><Outlet /></div></main>
      </section>

      <AnimatePresence>
        {confirmSignOut && <div className="fixed inset-0 z-[60] flex items-center justify-center bg-deep/70 p-4 ">
          <motion.div initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="text-lg font-bold">Sign out of admin?</h2>
            <p className="mt-2 text-sm text-gray-600">Your administrator session will end on this device.</p>
            <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setConfirmSignOut(false)} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium hover:bg-gray-50">Cancel</button><button type="button" onClick={handleSignOut} className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700">Sign out</button></div>
          </motion.div>
        </div>}
      </AnimatePresence>
    </div>
  );
}
