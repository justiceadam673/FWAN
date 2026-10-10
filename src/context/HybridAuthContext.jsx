import { createContext, useContext, useEffect, useState } from "react";
import { useAuth as useFirebaseAuth } from "./AuthContext";
import { api as dataApi, getAuthProvider, getBackendMode, setAuthProvider } from "../services/dataService";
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

export function HybridAuthProvider({ children }) {
  const firebaseState = useFirebaseAuth();
  const firebaseUser = firebaseState?.currentUser;
  const firebaseProfile = firebaseState?.userData;
  const [expressUser, setExpressUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    if (getToken()) {
      try {
        const user = normalizeUser(await dataApi.auth.me());
        setExpressUser(user);
        setLoading(false);
        return user;
      } catch (error) {
        if (getAuthProvider() === "express") {
          setExpressUser(null);
          setLoading(false);
          return null;
        }
        if (!firebaseUser) setExpressUser(null);
      }
    }
    if (firebaseUser && getBackendMode() !== "express") {
      setAuthProvider("firebase", firebaseUser.email);
      const user = normalizeUser({ ...firebaseUser, ...(firebaseProfile || {}) });
      setExpressUser(user);
      setLoading(false);
      return user;
    }
    setExpressUser(null);
    setLoading(false);
    return null;
  };

  useEffect(() => {
    void refresh();
  }, [firebaseUser?.uid, firebaseProfile]);

  const signIn = async (email, password, role) => {
    const response = await dataApi.auth.login(email, password, role);
    const user = normalizeUser(response);
    if (user?.uid) setExpressUser(user);
    else await refresh();
    return response;
  };

  const signUp = async (data) => dataApi.auth.register(data);

  const signOut = async () => {
    await dataApi.auth.logout();
    setExpressUser(null);
    setLoading(false);
  };

  const user = expressUser || (getBackendMode() !== "express" && firebaseUser ? normalizeUser({ ...firebaseUser, ...(firebaseProfile || {}) }) : null);
  const value = {
    user,
    currentUser: user,
    userData: firebaseProfile || user,
    role: user?.role || firebaseProfile?.role || null,
    loading,
    signIn,
    signUp,
    signOut,
    refresh,
  };

  return <HybridAuthContext.Provider value={value}>{children}</HybridAuthContext.Provider>;
}

export function useAuth() {
  return useContext(HybridAuthContext);
}
