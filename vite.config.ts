import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  build: {
    sourcemap: mode === "development",
    cssCodeSplit: true,
    target: "es2022",
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("react") || id.includes("react-dom") || id.includes("react-router-dom")) {
              return "vendor-core";
            }
            if (id.includes("framer-motion")) {
              return "vendor-framer";
            }
            if (id.includes("lucide-react")) {
              return "vendor-icons";
            }
            if (id.includes("@emailjs") || id.includes("zod") || id.includes("react-hook-form")) {
              return "vendor-forms";
            }
          }
        },
      },
    },
    chunkSizeWarningLimit: 500,
  },
  esbuild: {
    drop: mode === "production" ? ["console", "debugger"] : [],
  },
  plugins: [
    react(),
    {
      // CSP is header-only (public/_headers) in prod. The index.html meta CSP is the
      // only CSP the dev server applies — and script-src dropped 'unsafe-inline', which
      // would block Vite's inline HMR preamble. Strip the meta in dev, keep in build.
      name: "drop-csp-meta-in-dev",
      apply: "serve",
      transformIndexHtml: (html: string) =>
        html.replace(/\s*<meta http-equiv="Content-Security-Policy"[^>]*>/, ""),
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));

