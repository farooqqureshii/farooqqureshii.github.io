import defaultTheme from "tailwindcss/defaultTheme";
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{astro,html,js,md,ts}"],
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ["'Switzer'", "-apple-system", "BlinkMacSystemFont", "'Helvetica Neue'", "Helvetica", "Arial", ...defaultTheme.fontFamily.sans],
        serif: ["'Source Serif 4'", "'Charter'", "Georgia", ...defaultTheme.fontFamily.serif],
        mono: [...defaultTheme.fontFamily.mono],
      },
    },
  },
  plugins: [],
};

export default config;
