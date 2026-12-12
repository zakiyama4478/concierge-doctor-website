import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

// 独自ドメイン(concierge-doctor.jp)でルート配信するため base は "/"
// 日本語版(/)と英語版(/en/)の2ページを出力する
export default defineConfig({
  base: "/",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(root, "index.html"),
        en: resolve(root, "en/index.html"),
      },
    },
  },
});
