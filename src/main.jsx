import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import "./i18n";
import { addCollection } from "@iconify/react";
import icons from "./icons.json";
import { AuthProvider } from "./context/AuthContext";
import { HybridAuthProvider } from "./context/HybridAuthContext";

// Bundled so that icons don't wait for a third-party server.
icons.forEach((collection) => addCollection(collection));

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <HybridAuthProvider>
        <App />
      </HybridAuthProvider>
    </AuthProvider>
  </StrictMode>
);
