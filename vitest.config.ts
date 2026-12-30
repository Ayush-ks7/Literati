import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: [
      { find: "@", replacement: path.resolve(__dirname, "./src") },
      {
        find: "react-router-dom",
        replacement: path.resolve(
          __dirname,
          "./src/test/mock-react-router-dom.tsx",
        ),
      },
      {
        find: /^react$/,
        replacement: path.resolve(__dirname, "./node_modules/react/index.js"),
      },
      {
        find: /^react-dom$/,
        replacement: path.resolve(
          __dirname,
          "./node_modules/react-dom/index.js",
        ),
      },
      {
        find: /^react\/(.*)$/,
        replacement: path.resolve(__dirname, "./node_modules/react/$1"),
      },
      {
        find: /^react-dom\/(.*)$/,
        replacement: path.resolve(__dirname, "./node_modules/react-dom/$1"),
      },
    ],
  },
});
