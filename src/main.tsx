import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "@fontsource/audiowide/latin-400.css";
import "@fontsource/press-start-2p/latin-400.css";
import "./styles.css";
import "./responsive-fixes.css";

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);