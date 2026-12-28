import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, firestore } from "../FireBaseConfig";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => onAuthStateChanged(auth, async (user) => {
    let profile = null;
    if (user) {
      try {
        const snapshot = await getDoc(doc(firestore, "users", user.uid));
        if (snapshot.exists()) profile = snapshot.data();
      } catch (error) {
        console.error("Could not load the Firebase profile:", error);
      }
      if (auth.currentUser?.uid !== user.uid) return;
    }
    setCurrentUser(user);
    setUserData(profile);
    setLoading(false);
  }), []);

  return (
    <AuthContext.Provider value={{ currentUser, userData, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
