/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Muted champagne gold — the single accent.
        // Soft camel / terracotta — the single accent for the light theme
        camel: {
          DEFAULT: "#D4A373",
          light: "#E3C29B",
          dark: "#C08C5A",
        },
      },
      fontFamily: {
        sans: ["var(--font-jakarta)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "Cambria", "serif"],
      },
      letterSpacing: {
        tightish: "-0.015em",
        executive: "0.04em",
      },
      boxShadow: {
        // Soft, editorial elevation for the light theme.
        soft: "0 8px 30px rgba(0,0,0,0.04)",
        "soft-md": "0 12px 40px rgba(0,0,0,0.07)",
        "soft-lg": "0 24px 60px -20px rgba(41,37,36,0.12)",
        "camel-soft": "0 14px 50px -18px rgba(212,163,115,0.45)",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        "pulse-soft": "pulse-soft 4.5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
