import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
// dev server runs on port 3000 (Vite's default is 5173)
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
});
