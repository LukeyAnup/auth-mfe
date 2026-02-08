import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "authMFE",
      filename: "remoteEntry.js",
      exposes: {
        "./LoginPage": "./src/pages/login.tsx",
        "./RegisterPage": "./src/pages/register.tsx",
        "./AuthProvider": "./src/context/authContext.tsx",
        "./ProtectedRoute": "./src/routes/protectedRoute.tsx",
      },
      shared: [
        "react",
        "react-dom",
        "react-router-dom",
        "i18next",
        "react-i18next",
        "react-toastify",
      ],
    }),
  ],
  base: "/auth-mfe/",
  server: { port: 3001 },
  preview: { port: 3001, cors: true },
  build: {
    target: "esnext",
  },
});
