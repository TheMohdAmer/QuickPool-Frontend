import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import process from "node:process";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      allowedHosts: [
        "desktop-perky-cartload.ngrok-free.dev",
      ],
      proxy: {
        "/api": {
          target: env.VITE_BACKEND_URL || "http://localhost:8086",
          changeOrigin: true,
        },
      },
    },
  };
});