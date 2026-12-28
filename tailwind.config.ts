import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#faf7f2",
          100: "#f3ede2",
          200: "#e6d7c1",
          300: "#d4ba96",
          400: "#c09768",
          500: "#b07d4b",
          600: "#9c663b",
          700: "#815032",
          800: "#6b422d",
          900: "#583728",
          950: "#301b13",
        },
        ink: {
          50: "#f7f7f6",
          100: "#e5e5e2",
          200: "#cacac4",
          300: "#a8a89f",
          400: "#85857b",
          500: "#6a6a61",
          600: "#54544c",
          700: "#45453f",
          800: "#393935",
          900: "#1c1c1a",
          950: "#111110",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        arabic: ["var(--font-cairo)", "var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
