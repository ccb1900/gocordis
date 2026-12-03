import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The shell is deliberately thin: product renderers live in plugin client
// modules, reusable infrastructure lives in @gocordis/console-runtime.
export default defineConfig({
  server: { proxy: { "/api": "http://localhost:8080" } },
  plugins: [react()],
  resolve: {
    // console-runtime arrives as a file: dependency symlink in node_modules.
    // Keep that symlink path (do not alias to ../console-runtime/src) so its
    // imports resolve against THIS package's node_modules in a clean checkout,
    // and dedupe so React/antd stay single-instance.
    preserveSymlinks: true,
    dedupe: ["react", "react-dom", "antd", "@ant-design/icons"],
  },
  build: { outDir: "dist", emptyOutDir: true },
});
