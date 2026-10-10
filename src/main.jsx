import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import "./i18n";
import { AuthProvider } from "./context/AuthContext"; // ✅ import
import { HybridAuthProvider } from "./context/HybridAuthContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <HybridAuthProvider>
        <App />
      </HybridAuthProvider>
    </AuthProvider>
  </StrictMode>
);
