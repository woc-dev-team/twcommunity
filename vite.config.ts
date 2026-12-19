import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import path from "path";

export default defineConfig(({ mode }) => ({
  assetsInclude: ["**/*.png", "**/*.jpeg", "**/*.jpg", "**/*.svg"],
  plugins: [react(), tsconfigPaths()],
  base: mode === "production" ? "/" : "/",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    proxy: {
      "/v1": {
        target: "https://openapi.naver.com",
        changeOrigin: true,
        secure: false,
      },
    },
  },
}));