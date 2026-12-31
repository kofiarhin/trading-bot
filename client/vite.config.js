import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
  // Vitest runs on its own Vite 7, which needs this to compile JSX without a React import.
  // Vite 8 (dev and build) handles JSX through the React plugin.
  ...(mode === "test" ? { esbuild: { jsx: "automatic" } } : {}),
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: "./test/setup.js",
  },
}));
