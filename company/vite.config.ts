import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  publicDir: "dist",
  build: {
    outDir: ".vite-out",
    emptyOutDir: true,
  },
  plugins: [cloudflare()],
});
