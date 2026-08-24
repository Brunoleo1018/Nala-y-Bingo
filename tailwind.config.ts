import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  darkMode: "media",
  theme: {
    extend: {
      colors: {
        bg: "#EEEFE9",
        surface: "#FFFFFF",
        surface2: "#E4E4DB",
        ink: "#1A1F1C",
        inkmuted: "#565C52",
        inksoft: "#7B8074",
        accent: { DEFAULT: "#1F6F68", strong: "#134E49", tint: "#DCEAE7" },
        red: { DEFAULT: "#AE3A2C", tint: "#F4DFDA" },
        amber: { DEFAULT: "#9C6A16", tint: "#F3E5C7" },
        orange: { DEFAULT: "#A84E20", tint: "#F2DFCB" },
        purple: { DEFAULT: "#6E4A8E", tint: "#EAE1F0" },
        line: "rgba(26,31,28,0.14)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial Narrow", "sans-serif"],
        body: ["var(--font-body)", "-apple-system", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [],
};
export default config;
