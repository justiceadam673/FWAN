import React, { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../FireBaseConfig";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/HybridAuthContext";
import BackendStatusBadge from "../COMPONENTS/BackendStatusBadge";

const FarmersDashBoardLayout = () => {
  const [user, setUser] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();
  const { user: hybridUser, signOut: hybridSignOut } = useAuth();

  useEffect(() => {
    if (hybridUser) {
      setUser(hybridUser);
      updateAvatarUrl(hybridUser);
    }
  }, [hybridUser]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        currentUser.reload().then(() => {
          updateAvatarUrl(currentUser);
        });
      }
    });
    return () => unsubscribe();
  }, []);

  const updateAvatarUrl = (user) => {
    if (user?.photoURL) {
      setAvatarUrl(`${user.photoURL}?${Date.now()}`);
    } else {
      const initials = getInitials(user);
      setAvatarUrl(
        `https://ui-avatars.com/api/?name=${initials}&background=3D8236&color=fff&size=90&bold=true`
      );
    }
  };

  const getDisplayName = () => {
    if (user?.displayName) return user.displayName.split(" ")[0];
    if (user?.email) return user.email.split("@")[0];
    return "Farmer";
  };

  const getInitials = (user) => {
    if (user?.displayName) {
      const names = user.displayName.split(" ");
      return names
        .map((n) => n[0])
        .join("")
        .toUpperCase();
    }
    if (user?.email) return user.email[0].toUpperCase();
    return "F";
  };

  const handleLogout = async () => {
    try {
      await hybridSignOut();
      toast.success("Logged out successfully!");
      navigate("/role");
    } catch (error) {
      console.error("Logout Error:", error);
      toast.error("Error logging out. Try again.");
    } finally {
      setShowLogoutModal(false);
    }
  };

  return (
    <main className="h-screen flex flex-col font-[Poppins] bg-slate-50 overflow-hidden">
      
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

              <h3 className="text-lg font-bold text-gray-900 mb-1">Log Out</h3>
              <p className="text-sm text-gray-500 mb-6 font-inter">
                Are you sure you want to end your active session?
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
                  Log Out
                </motion.button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* HEADER (Desktop & Tablet) */}
      <header className="hidden md:flex justify-between items-center bg-white border-b border-gray-100 px-8 py-5 shadow-sm">
        
        {/* User Info Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4"
        >
          <div className="relative">
            <img
              src={avatarUrl || null}
              className="w-14 h-14 rounded-2xl object-cover ring-2 ring-[#3D8236]/20 shadow-md"
              alt="Farmer Profile"
              onError={(e) => {
                const initials = getInitials(user);
                e.target.src = `https://ui-avatars.com/api/?name=${initials}&background=3D8236&color=fff&size=90&bold=true`;
              }}
            />
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
          </div>

          <div>
            <h1 className="flex items-center text-xl font-bold text-gray-900 gap-2">
              Hello, {getDisplayName()}
              <motion.span
                animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1 }}
                className="inline-block origin-bottom-right"
              >
                👋
              </motion.span>
            </h1>
            <p className="text-xs text-gray-500 font-inter mt-0.5">
              Welcome back to your farm management portal.
            </p>
          </div>
        </motion.div>

        {/* Action Controls Section */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4"
        >
          <BackendStatusBadge />
          {/* Notification Bell Slot */}
          <button
            type="button"
            className="p-2.5 rounded-2xl bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors relative"
          >
            <Icon icon="lucide:bell" width={20} height={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#3D8236] rounded-full" />
          </button>

          {/* Logout Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowLogoutModal(true)}
            className="flex items-center gap-2 bg-red-50 text-red-600 hover:bg-red-100 font-semibold text-xs py-2.5 px-4 rounded-xl transition-all duration-200"
          >
            <span>Log Out</span>
            <Icon icon="ic:outline-logout" width={18} height={18} />
          </motion.button>
        </motion.div>
      </header>

      {/* CONTENT AREA */}
      <section className="flex-1 overflow-y-auto bg-slate-50 p-4 md:p-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="h-full"
        >
          <Outlet />
        </motion.div>
      </section>

    </main>
  );
};

export default FarmersDashBoardLayout;