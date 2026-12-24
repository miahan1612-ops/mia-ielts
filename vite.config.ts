import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const r = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: {
      "@": r("./src"),
      "next/link": r("./src/shims/link.tsx"),
      "next/navigation": r("./src/shims/navigation.ts"),
    },
  },
  build: { assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
});
