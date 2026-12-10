import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

// La CSP de index.html bloque le CSS injecté par Vite (<style>) et le script inline
// de React Refresh : on la retire seulement du serveur de dev. Le build la garde.
const sansCspEnDev = (): Plugin => ({
  name: "sans-csp-en-dev",
  apply: "serve",
  transformIndexHtml: (html) =>
    html.replace(/\s*<meta http-equiv="Content-Security-Policy"[^>]*>/, ""),
});

export default defineConfig({
  base: '/Portfolio/',
  plugins: [react(), sansCspEnDev()],
});
