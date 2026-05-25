import { defineConfig } from "vite";

export default defineConfig({
  root: "src",
  base: "/lab12_multimedios/",
  publicDir: "../public",
  build: {
    outDir: "../dist",
  },
  test: {
    environment: "happy-dom",
    globals: true
  }
});