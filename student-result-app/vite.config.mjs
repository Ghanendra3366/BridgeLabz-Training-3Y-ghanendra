import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  root: "public",
  plugins: [react()],
  publicDir: false,
  build: {
    outDir: "../build",
    emptyOutDir: true
  }
});
