import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

// Builds straight into the repo root so GitHub Pages (deploying from main /)
// serves it: ../index.html, ../resume.html and hashed bundles in ../app/.
// Images live in ../assets and are referenced with relative URLs.
export default defineConfig({
  plugins: [react()],
  base: "./",
  publicDir: false,
  build: {
    outDir: "..",
    emptyOutDir: false,
    assetsDir: "app",
    rollupOptions: {
      input: { main: "index.html", resume: "resume.html" },
    },
  },
})
