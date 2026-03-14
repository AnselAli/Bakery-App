// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bakery: {
          cream: "#FDF8F3",
          "cream-dark": "#F5EDE4",
          brown: "#8B4513",
          "brown-light": "#A0522D",
          "brown-dark": "#5D3A1A",
          gold: "#D4A574",
          "gold-light": "#E6C9A8",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;