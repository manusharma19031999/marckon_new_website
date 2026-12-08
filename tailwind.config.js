/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        pearl: "#F8FAFC",
        slateInk: "#0F172A",
        slateMuted: "#475569",
        indigoBrand: "#4F46E5",
        indigoHover: "#4338CA",
        indigoSoft: "#EEF2FF",
      },
      boxShadow: {
        card: "0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 8px 24px -4px rgba(15, 23, 42, 0.06)",
        cardHover:
          "0 4px 12px -2px rgba(79, 70, 229, 0.08), 0 16px 32px -6px rgba(15, 23, 42, 0.08)",
      },
    },
  },
  plugins: [],
};
