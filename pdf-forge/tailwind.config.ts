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
        neo: {
          yellow: "#FFD400",
          cyan: "#00E5FF",
          pink: "#FF3CAC",
          green: "#00FF7F",
          gray: "#E5E5E5",
          black: "#000000",
          white: "#FFFFFF",
        },
      },
      borderWidth: {
        "3": "3px",
        "4": "4px",
      },
      boxShadow: {
        neo: "4px 4px 0px 0px #000000",
        "neo-lg": "6px 6px 0px 0px #000000",
        "neo-active": "2px 2px 0px 0px #000000",
      },
      fontFamily: {
        heading: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
