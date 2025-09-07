import { defineConfig } from "vite";
import { ViteEjsPlugin } from "vite-plugin-ejs";
import { navLinks } from "./ejs-data.js";
export default defineConfig({
  base: "/mongoru/",
  root: "./src",
  publicDir: "../public",
  build: {
    outDir: "../dist",
    copyPublicDir: true,
    rollupOptions: {
      input: {
        index: "src/index.html",
      },
    },
  },
  plugins: [
    ViteEjsPlugin({
      navLinks,
    }),
  ],
  server: {
    port: 3000,
    open: true, // サーバー起動時に自動でブラウザを開く
  },
});
