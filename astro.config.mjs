// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site:
    process.env.NODE_ENV === "production"
      ? "https://farooqqureshi.com"
      : "https://farooqqureshii.github.io",
  output: "static",
  integrations: [sitemap(), tailwind()],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  compressHTML: true,
  markdown: {
    shikiConfig: {
      themes: {
        light: "catppuccin-latte",
        dark: "catppuccin-mocha",
      },
    },
  },
});
