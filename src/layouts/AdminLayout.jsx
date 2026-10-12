import { useState } from "react";
import { Icon } from "@iconify/react";
import { AnimatePresence, motion } from "framer-motion";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/HybridAuthContext";
import logo from "../assets/img/fwan.png";

const navItems = [
  { path: "/adminoverview", label: "Overview", icon: "mage:dashboard-2" },
  { path: "/adminusers", label: "Users", icon: "lucide:users" },
  { path: "/adminlistings", label: "Listings", icon: "solar:clipboard-outline" },
  { path: "/adminorders", label: "Offers & Orders", icon: "lucide:shopping-bag" },
  { path: "/adminpayments", label: "Payments review", icon: "lucide:badge-alert" },
  { path: "/adminprices", label: "Market prices", icon: "lucide:chart-no-axes-combined" },
];

export default function AdminLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [confirmSignOut, setConfirmSignOut] = useState(false);
  const { user, signOutAdmin } = useAuth();
  const navigate = useNavigate();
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
    <div className="flex h-full flex-col justify-between px-5 py-6">
      <div>
        <div className="mb-8 flex items-center justify-between">
          <NavLink to="/adminoverview" onClick={() => setDrawerOpen(false)} aria-label="FWAN admin overview">
            <img src={logo} alt="FWAN" className="h-10 w-auto object-contain" />
          </NavLink>
          <button type="button" onClick={() => setDrawerOpen(false)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 md:hidden" aria-label="Close menu"><Icon icon="lucide:x" width={20} /></button>
        </div>
        <div className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-gray-400">Administration</div>
        <nav className="space-y-1.5">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} onClick={() => setDrawerOpen(false)} className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition ${isActive ? "bg-[#3D8236] text-white shadow-md shadow-[#3D8236]/15" : "text-gray-600 hover:bg-emerald-50 hover:text-[#3D8236]"}`}>
              <Icon icon={item.icon} width={19} height={19} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      <div className="border-t border-gray-100 pt-4">
        <NavLink to="/adminprofile" onClick={() => setDrawerOpen(false)} className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-gray-50">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-[#3D8236]"><Icon icon="lucide:shield-check" width={21} /></span>
          <span className="min-w-0"><span className="block truncate text-sm font-semibold text-gray-800">{displayName}</span><span className="block text-xs text-gray-500">Administrator</span></span>
        </NavLink>
        <button type="button" onClick={() => setConfirmSignOut(true)} className="mt-2 flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"><Icon icon="lucide:log-out" width={19} />Sign out</button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen min-h-screen w-full overflow-hidden bg-[#F8FAFC] font-[Poppins] text-gray-900">
      <aside className="hidden w-64 shrink-0 border-r border-gray-100 bg-white md:block">{sidebar}</aside>
      <AnimatePresence>
        {drawerOpen && <>
          <motion.button type="button" aria-label="Close navigation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawerOpen(false)} className="fixed inset-0 z-40 bg-black/40 md:hidden" />
          <motion.aside initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", stiffness: 320, damping: 32 }} className="fixed inset-y-0 left-0 z-50 w-[min(20rem,86vw)] bg-white shadow-2xl md:hidden">{sidebar}</motion.aside>
        </>}
      </AnimatePresence>
      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button type="button" onClick={() => setDrawerOpen(true)} aria-label="Open navigation" className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"><Icon icon="lucide:menu" width={21} /></button>
            <span className="truncate text-sm font-semibold text-gray-800 sm:text-base">Administrator console</span>
          </div>
          <div className="flex items-center gap-3">
            <NavLink to="/adminprofile" className="flex items-center gap-2 rounded-xl px-2 py-1.5 text-left hover:bg-gray-50">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-50 text-[#3D8236]"><Icon icon="lucide:user-round" width={19} /></span>
              <span className="hidden max-w-40 truncate text-sm font-medium text-gray-700 sm:inline">{displayName}</span>
              <Icon icon="lucide:chevron-down" width={15} className="hidden text-gray-400 sm:block" />
            </NavLink>
            <button type="button" onClick={() => setConfirmSignOut(true)} aria-label="Sign out" title="Sign out" className="rounded-xl p-2 text-gray-500 transition hover:bg-red-50 hover:text-red-600"><Icon icon="lucide:log-out" width={19} /></button>
          </div>
        </header>
        <main className="min-h-0 flex-1 overflow-y-auto"><Outlet /></main>
      </section>

      <AnimatePresence>
        {confirmSignOut && <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <motion.div initial={{ opacity: 0, y: 12, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} className="w-full max-w-sm rounded-2xl border border-gray-100 bg-white p-6 shadow-2xl">
            <h2 className="text-lg font-bold">Sign out of admin?</h2>
            <p className="mt-2 text-sm text-gray-600">Your administrator session will end on this device.</p>
            <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setConfirmSignOut(false)} className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium hover:bg-gray-50">Cancel</button><button type="button" onClick={handleSignOut} className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700">Sign out</button></div>
          </motion.div>
        </div>}
      </AnimatePresence>
    </div>
  );
}
