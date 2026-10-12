import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { useAuth } from "../context/HybridAuthContext";
import { toast } from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

import logo from "../assets/img/fwan.png";
import LanguageSwitcher from "../COMPONENTS/GENERAL-UTILITY/LanguageSwitcher";

const navLinks = [
  { path: "/buyersoverview", label: "Overview", icon: "mage:dashboard-2" },
  { path: "/buyerscart", label: "Cart", icon: "solar:clipboard-outline" },
  { path: "/buyershistory", label: "History", icon: "codicon:history" },
  { path: "/buyerstracking", label: "Tracking", icon: "hugeicons:location-08" },
  { path: "/buyersprofile", label: "Profile", icon: "fluent:person-28-regular" },
];

const BuyersSidebarLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { signOut } = useAuth();

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success("Logged out successfully!");
      navigate("/role");
    } catch (error) {
      console.error("Logout Error:", error);
      toast.error("Error logging out. Try again.");
    }
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full justify-between p-6 font-[Poppins]">
      {/* Top Header & Branding */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <img
            src={logo}
            alt="FWAN Logo"
            className="h-10 w-auto object-contain"
          />
          <button
            onClick={closeSidebar}
            className="md:hidden text-gray-500 hover:text-gray-900 p-1.5 rounded-xl bg-slate-100 transition-colors"
          >
            <Icon icon="mdi:close" width={22} height={22} />
          </button>
        </div>

        {/* Navigation Section */}
        <nav className="space-y-2">
          {navLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `relative flex items-center gap-3.5 px-4 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-300 ${
                  isActive
                    ? "bg-[#3D8236] text-white shadow-lg shadow-[#3D8236]/20"
                    : "text-gray-600 hover:text-[#3D8236] hover:bg-emerald-50/60"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon icon={item.icon} width={22} height={22} />
                  <span>{item.label}</span>

                  {/* Active Indicator Bar */}
                  {isActive && (
                    <motion.div
                      layoutId="activeBuyerNavIndicator"
                      className="absolute right-2 w-1.5 h-6 bg-white rounded-full"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Sidebar Bottom Footer Actions */}
      <div className="space-y-4 pt-6 border-t border-gray-200/60">
        {/* Language Switcher Slot */}
        <div className="w-full">
          <LanguageSwitcher />
        </div>

        {/* Quick Logout Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-semibold text-xs py-3 px-4 rounded-2xl transition-all"
        >
          <Icon icon="ic:outline-logout" width={18} height={18} />
          <span>Sign Out</span>
        </motion.button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen w-full bg-[#F8FAFC] font-[Poppins] overflow-hidden">
      
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-72 h-full bg-white border-r border-gray-100 shadow-sm shrink-0 z-20">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Navigation with AnimatePresence */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeSidebar}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
            />

            {/* Slide-out Sidebar Drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 bottom-0 z-50 w-80 bg-white shadow-2xl md:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Page Layout Container */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        
        {/* Mobile Top Navbar Header */}
        <header className="md:hidden flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
          <button
            onClick={toggleSidebar}
            className="p-2 text-gray-700 hover:text-[#3D8236] hover:bg-slate-50 rounded-xl transition-colors"
          >
            <Icon icon="bi:list" width={26} height={26} />
          </button>

          <img src={logo} alt="FWAN Logo" className="h-8 w-auto object-contain" />

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleLogout}
            className="p-2 text-gray-600 hover:text-red-600 transition-colors"
          >
            <Icon icon="ic:outline-logout" width={22} height={22} />
          </motion.button>
        </header>

        {/* Dynamic Outlet Page Content Area */}
        <main className="flex-1 overflow-y-auto bg-[#F8FAFC]">
          <Outlet />
        </main>
      </div>

    </div>
  );
};

export default BuyersSidebarLayout;