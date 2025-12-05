// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,

    // Main fix: allow the Devbox / CodeSandbox hosts
    allowedHosts: [
      "xdmwq5-5173.csb.app", // the one in your error
      ".csb.app",
      ".codesandbox.io",
      "*", // fallback to accept any host
    ],
  },
  preview: {
    host: true,
    port: 4173,
  },
});
