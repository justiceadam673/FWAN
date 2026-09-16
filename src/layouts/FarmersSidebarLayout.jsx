import React, { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { signOut } from "firebase/auth";
import { auth } from "../FireBaseConfig";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";

import logo from "../assets/img/fwan.png";
import LanguageSwitcher from "../COMPONENTS/GENERAL-UTILITY/LanguageSwitcher";

const FarmersSidebarLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const navigate = useNavigate();

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const closeSidebar = () => setIsSidebarOpen(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success("Logged out successfully!");
      navigate("/role");
    } catch (error) {
      console.error("Logout Error:", error);
      toast.error("Error logging out. Try again.");
    } finally {
      setShowLogoutModal(false);
    }
  };

  const navItems = [
    { path: "/farmersoverview", label: "Overview", icon: "mage:dashboard-2" },
    { path: "/farmerslisting", label: "Listings", icon: "solar:clipboard-outline" },
    { path: "/farmersoffers", label: "My Offers", icon: "tabler:message" },
    { path: "/farmershistory", label: "History", icon: "codicon:history" },
    { path: "/farmerstracking", label: "Tracking", icon: "hugeicons:location-08" },
    { path: "/farmersprofile", label: "Profile", icon: "fluent:person-28-regular" },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-[Poppins] overflow-hidden">
      
      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl max-w-sm w-full border border-gray-100 relative text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center mx-auto mb-4">
                <Icon icon="lucide:log-out" width={28} height={28} />
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-1">Confirm Logout</h3>
              <p className="text-sm text-gray-500 mb-6 font-inter">
                Are you sure you want to log out of your farmer account?
              </p>

              <div className="flex gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => setShowLogoutModal(false)}
                  className="w-1/2 py-2.5 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 text-sm transition-all"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={handleLogout}
                  className="w-1/2 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold shadow-md shadow-red-500/20 transition-all"
                >
                  Logout
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Glassmorphism Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSidebar}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar Container */}
      <aside
        className={`fixed md:static top-0 left-0 z-50 h-full w-[280px] bg-white border-r border-gray-100 flex flex-col justify-between p-6 transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div>
          {/* Top Header: Logo + Close Button */}
          <div className="flex items-center justify-between mb-10 mt-2">
            <NavLink to="/farmersoverview" onClick={closeSidebar} className="flex items-center gap-2">
              <img src={logo} alt="FWAN Logo" className="h-10 w-auto" />
            </NavLink>
            <button
              type="button"
              onClick={closeSidebar}
              className="p-1.5 rounded-xl bg-gray-100 text-gray-500 hover:text-gray-900 md:hidden transition-colors"
            >
              <Icon icon="mdi:close" width={22} height={22} />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={closeSidebar}
                className={({ isActive }) =>
                  `relative flex items-center gap-3.5 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                    isActive ? "text-white" : "text-gray-600 hover:text-[#3D8236] hover:bg-emerald-50/50"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.div
                        layoutId="farmerActiveTab"
                        className="absolute inset-0 bg-[#3D8236] rounded-2xl shadow-md shadow-[#3D8236]/20"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}
                    <Icon icon={item.icon} width={22} height={22} className="relative z-10" />
                    <span className="relative z-10">{item.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="pt-6 border-t border-gray-100 flex flex-col gap-3">
          <LanguageSwitcher />

          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowLogoutModal(true)}
            className="flex items-center gap-3 w-full px-4 py-3 rounded-2xl text-sm font-semibold text-red-600 bg-red-50/60 hover:bg-red-100/70 transition-all duration-200"
          >
            <Icon icon="ic:outline-logout" width={20} height={20} />
            <span>Log Out</span>
          </motion.button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Mobile Navbar */}
        <header className="md:hidden flex items-center justify-between px-5 py-4 bg-white border-b border-gray-100 sticky top-0 z-30">
          <button
            type="button"
            onClick={toggleSidebar}
            className="p-2 rounded-xl bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <Icon icon="bi:list" width={24} height={24} />
          </button>

          <img src={logo} alt="FWAN Logo" className="h-8 w-auto" />

          <button
            type="button"
            onClick={() => setShowLogoutModal(true)}
            className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
          >
            <Icon icon="ic:outline-logout" width={20} height={20} />
          </button>
        </header>

        {/* Dynamic Nested Page Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50 p-4 md:p-8">
          <Outlet />
        </main>
      </div>

    </div>
  );
};

export default FarmersSidebarLayout;