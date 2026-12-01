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
        brand: {
          teal: "#0E5E56",
          "teal-dark": "#09403A",
          green: "#63DB00",
          red: "#F24338",
          grey: "#B0B3B2",
          "grey-light": "#F4F5F5",
        },
      },
    },
  },
  plugins: [],
};

export default config;
