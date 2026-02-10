import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  root: "./client",
  server: {
    host: "::",
    port: 8080,
  },
  build: {
    outDir: "../dist/spa",
    // Performance optimizations
    minify: "terser",
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
      },
    },
    // Code splitting strategy
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "animation": ["framer-motion"],
          "ui-vendor": ["@radix-ui/react-accordion", "@radix-ui/react-alert-dialog", "@radix-ui/react-aspect-ratio"],
          "utils": ["clsx", "tailwind-merge", "zod"],
        },
      },
    },
    // Optimize CSS
    cssCodeSplit: true,
    // Source maps only in development
    sourcemap: mode === "development",
    // Chunk size warnings
    chunkSizeWarningLimit: 500,
    // Reduce initial payload
    reportCompressedSize: true,
  },
  plugins: [
    react({
      jsc: {
        transform: {
          react: {
            throwIfNamespace: false,
            development: mode === "development",
            refresh: mode === "development",
          },
        },
      },
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./client"),
      "@shared": path.resolve(__dirname, "./shared"),
    },
  },
  // Optimize dependencies
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-router-dom",
      "framer-motion",
      "@radix-ui/react-accordion",
      "@radix-ui/react-alert-dialog",
      "lucide-react",
      "clsx",
      "tailwind-merge",
    ],
    exclude: ["server"],
  },
}));
