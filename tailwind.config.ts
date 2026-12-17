import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        teal: "#168D91",
        "deep-teal": "#126D70",
        "soft-teal": "#EAF6F5",
        coral: "#E78B76",
        ink: "#202B30",
        muted: "#778286",
      },
      fontFamily: {
        sans: ["var(--font-body)", "sans-serif"],
        display: ["var(--font-display)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
