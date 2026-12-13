import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#e6f7f8",
          100: "#cceff1",
          200: "#99dfe3",
          300: "#66cfd5",
          400: "#33bfc7",
          500: "#24A9B2",
          600: "#1e8e96",
          700: "#18737a",
          800: "#12585e",
          900: "#0c3c41",
          DEFAULT: "#24A9B2",
        },
        accent: {
          DEFAULT: "#1e8e96",
        },
      },
      fontFamily: {
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
