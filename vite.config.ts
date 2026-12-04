import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { VitePWA, VitePWAOptions } from "vite-plugin-pwa";

const manifestConfig: Partial<VitePWAOptions> = {
  registerType: "autoUpdate",
  injectRegister: false,
  includeAssets: ["favicon.ico", "apple-touch-icon.png", "masked-icon.svg"],
  manifest: {
    name: "Score More",
    short_name: "Score More",
    description:
      "Keep your score in this immersive scoreboard for all your games",
    icons: [
      { src: "/16x16.png", sizes: "16x16", type: "image/png" },
      { src: "/32x32.png", sizes: "32x32", type: "image/png" },
      { src: "/72x72.png", sizes: "72x72", type: "image/png" },
      { src: "/96x96.png", sizes: "96x96", type: "image/png" },
      { src: "/120x120.png", sizes: "120x120", type: "image/png" },
      { src: "/128x128.png", sizes: "128x128", type: "image/png" },
      { src: "/144x144.png", sizes: "144x144", type: "image/png" },
      { src: "/152x152.png", sizes: "152x152", type: "image/png" },
      { src: "/180x180.png", sizes: "180x180", type: "image/png" },
      { src: "/192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/384x384.png", sizes: "384x384", type: "image/png" },
      { src: "/512x512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    theme_color: "#6f528b",
    background_color: "#6f528b",
    display: "standalone",
    scope: "https://score-even-more.vercel.app/",
    start_url: "https://score-even-more.vercel.app/",
    orientation: "portrait",
  },
  devOptions: {
    enabled: false,
  },
};

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), VitePWA(manifestConfig)],
  css: {
    preprocessorOptions: {
      scss: {
        silenceDeprecations: [
          "import",
          "global-builtin",
          "color-functions",
          "if-function",
          "slash-div",
        ],
        quietDeps: true,
      },
    },
  },
  build: {
    chunkSizeWarningLimit: 700,
  },
  server: {
    open: "/",
  },
  test: {
    environment: "node",
    watch: false,
    coverage: {
      provider: "v8",
      include: ["src/**/*.{ts,tsx}"],
      exclude: [
        "src/models/*",
        "src/__mocks__/*",
        "src/main.tsx",
        "vite-env.d.ts",
        "src/localization/*",
      ],
      thresholds: {
        statements: 40,
        branches: 20,
        functions: 40,
        lines: 40,
      },
    },
  },
});
