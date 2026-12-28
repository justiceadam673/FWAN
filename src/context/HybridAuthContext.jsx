import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useAuth as useFirebaseAuth } from "./AuthContext";
import { api as dataApi, getAuthProvider, getBackendMode, leaveBackupSession } from "../services/dataService";
import { getToken } from "../services/api";

const HybridAuthContext = createContext(null);

function normalizeUser(value) {
  if (!value) return null;
  const user = value.user || value.data?.user || value;
  return {
    ...user,
    uid: user.uid || user.id || user._id,
    displayName: user.displayName || user.name || "",
    role: user.role || user.userType || "",
  };
}

// A Firebase user only counts as signed in when the backup is in use. Signing
// in to the main server also touches Firebase briefly, which must not switch
// the session over.
function usesFirebaseSession() {
  return getBackendMode() === "firebase" || getAuthProvider() === "firebase";
}

export function HybridAuthProvider({ children }) {
  const firebaseState = useFirebaseAuth();
  const firebaseUser = firebaseState?.currentUser;
  const firebaseProfile = firebaseState?.userData;
  const firebaseLoading = firebaseState?.loading;
  const [expressUser, setExpressUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    let user = null;
    if (usesFirebaseSession()) {
      if (firebaseUser) user = normalizeUser({ ...firebaseUser, ...(firebaseProfile || {}) });
    } else if (getToken()) {
      try {
        user = normalizeUser(await dataApi.auth.me());
      } catch (error) {
        console.error("Could not restore the session:", error);
      }
    }
    // A failed check keeps the current user while their token is still valid.
    setExpressUser((previous) => user || (getToken() ? previous : null));
    setLoading(false);
    return user;
  };

  useEffect(() => {
    if (usesFirebaseSession() && firebaseLoading) return;
    if (usesFirebaseSession() || !expressUser) void refresh();
  }, [firebaseUser?.uid, firebaseProfile, firebaseLoading]);

  useEffect(() => {
    leaveBackupSession().then((ended) => {
      if (!ended) return;
      setExpressUser(null);
      toast.info("The main server is back. Please sign in again to see your latest data.", { autoClose: 8000 });
    });
    const onLogout = () => setExpressUser(null);
    window.addEventListener("fwan:logout", onLogout);
    return () => window.removeEventListener("fwan:logout", onLogout);
  }, []);

  const signIn = async (email, password, role) => {
    const response = await dataApi.auth.login(email, password, role);
    const user = normalizeUser(response);
    if (user?.uid) setExpressUser(user);
    else await refresh();
    return response;
  };

  const signInAdmin = async (email, password) => {
    const response = await dataApi.auth.loginAdmin({ email, password });
    const user = normalizeUser(response);
    if (user?.uid) setExpressUser(user);
    else await refresh();
    return response;
  };

  const signUp = async (data) => {
    const response = await dataApi.auth.register(data);
    const user = normalizeUser(response);
    if (user?.uid) setExpressUser(user);
    return response;
  };

  const signOut = async () => {
    await dataApi.auth.logout();
    setExpressUser(null);
    setLoading(false);
  };

  const signOutAdmin = async () => {
    await dataApi.auth.logoutAdmin();
    setExpressUser(null);
    setLoading(false);
  };

  const user = expressUser;
  const value = {
    user,
    currentUser: user,
    userData: user,
    role: user?.role || null,
    loading,
    signIn,
    signInAdmin,
    signUp,
    signOut,
    signOutAdmin,
    refresh,
  };

  return <HybridAuthContext.Provider value={value}>{children}</HybridAuthContext.Provider>;
}

export function useAuth() {
  return useContext(HybridAuthContext);
}
