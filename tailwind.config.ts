import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors extracted directly from مركز نافذ للحجامة official logo
        brand: {
          crimson: "#C41E28",
          "crimson-dark": "#A31624",
          "crimson-deep": "#87111D",
          "crimson-soft": "#FDF2F3",
          "crimson-muted": "#F5D5D8",
          charcoal: "#2A3030",
          "charcoal-dark": "#1B2021",
          "charcoal-soft": "#4A5456",
          "charcoal-muted": "#6B7577",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          subtle: "#F6F8F9",
          muted: "#EEF2F4",
          border: "#E2E7EA",
          "border-strong": "#CBD3D7",
        },
      },
      fontFamily: {
        sans: ["var(--font-ibm-plex-arabic)", "var(--font-cairo)", "system-ui", "sans-serif"],
        display: ["var(--font-ibm-plex-arabic)", "var(--font-cairo)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(27, 32, 33, 0.04), 0 8px 24px -12px rgba(27, 32, 33, 0.08)",
        "card-hover": "0 4px 12px rgba(27, 32, 33, 0.06), 0 18px 36px -16px rgba(196, 30, 40, 0.14)",
        header: "0 1px 0 rgba(226, 231, 234, 0.9), 0 10px 30px -20px rgba(27, 32, 33, 0.1)",
        floating: "0 12px 32px -8px rgba(27, 32, 33, 0.18)",
      },
      borderRadius: {
        "2xl": "1.125rem",
        "3xl": "1.5rem",
      },
      container: {
        center: true,
        padding: {
          DEFAULT: "1.25rem",
          sm: "1.5rem",
          lg: "2rem",
        },
        screens: {
          xl: "1240px",
          "2xl": "1320px",
        },
      },
    },
  },
  plugins: [],
};

export default config;
