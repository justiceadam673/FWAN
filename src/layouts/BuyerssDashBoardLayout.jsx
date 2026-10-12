import React, { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Icon } from "@iconify/react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../FireBaseConfig";
import { toast } from "react-toastify";
import { motion } from "framer-motion";
import { useAuth } from "../context/HybridAuthContext";
import BackendStatusBadge from "../COMPONENTS/BackendStatusBadge";
// import NotificationBell from "./FarmersNotificationBell";

const BuyersDashBoardLayout = () => {
  const [user, setUser] = useState(null);
  const [avatarUrl, setAvatarUrl] = useState("");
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
        `https://ui-avatars.com/api/?name=${initials}&background=3D8236&color=fff&size=200&bold=true`
      );
    }
  };

  const getDisplayName = () => {
    if (user?.displayName) return user.displayName.split(" ")[0];
    if (user?.email) return user.email.split("@")[0];
    return "Buyer";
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
    return "B";
  };

  const handleLogout = async () => {
    try {
      await hybridSignOut();
      toast.success("Logged out successfully!");
      navigate("/role");
    } catch (error) {
      console.error("Logout Error:", error);
      toast.error("Error logging out. Try again.");
    }
  };

  return (
    <main className="h-screen w-full flex flex-col font-[Poppins] bg-[#F8FAFC]">
      {/* HEADER NAVBAR */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 md:px-8 py-4 flex items-center justify-between shadow-sm">
        
        {/* User Greeting & Avatar Badge */}
        <div className="flex items-center gap-3 md:gap-4">
          <div className="relative group">
            <img
              src={avatarUrl || null}
              className="w-12 h-12 md:w-14 md:h-14 rounded-2xl object-cover ring-2 ring-[#3D8236]/20 shadow-sm transition-transform duration-300 group-hover:scale-105"
              alt="Buyer Avatar"
              onError={(e) => {
                const initials = getInitials(user);
                e.target.src = `https://ui-avatars.com/api/?name=${initials}&background=3D8236&color=fff&size=200&bold=true`;
              }}
            />
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full shadow-sm" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base md:text-xl font-bold text-gray-900 flex items-center gap-1.5">
                <span>Hello, {getDisplayName()}</span>
                <motion.span
                  animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 3 }}
                  className="inline-block"
                >
                  <Icon icon="emojione:waving-hand" width={22} height={22} />
                </motion.span>
              </h1>
              <span className="hidden sm:inline-block text-[10px] font-bold text-[#3D8236] bg-[#3D8236]/10 px-2.5 py-0.5 rounded-full">
                Buyer
              </span>
            </div>
            <p className="text-xs text-gray-400 font-inter hidden sm:block">
              Welcome back to your marketplace workspace
            </p>
          </div>
        </div>

        {/* Action Controls & Logout Button */}
        <div className="flex items-center gap-3">
          <BackendStatusBadge />
          {/* Notification Bell Slot */}
          {/* <div className="p-2 text-gray-600 hover:text-[#3D8236] transition-colors rounded-xl bg-slate-50">
            <NotificationBell />
          </div> */}

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="flex items-center gap-2 bg-slate-50 hover:bg-red-50 text-gray-600 hover:text-red-600 font-semibold text-xs py-2.5 px-4 rounded-2xl border border-gray-200 hover:border-red-100 transition-all shadow-sm"
          >
            <span className="hidden sm:inline">Log Out</span>
            <Icon icon="ic:outline-logout" width={18} height={18} />
          </motion.button>
        </div>

      </header>

      {/* DYNAMIC CONTENT ROUTE OUTLET */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 overflow-y-auto bg-[#F8FAFC] p-4 md:p-8"
      >
        <Outlet />
      </motion.section>
    </main>
  );
};

export default BuyersDashBoardLayout;