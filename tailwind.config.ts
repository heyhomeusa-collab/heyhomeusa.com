import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { ink: "#0F172A", surface: "#F8FAFC", cobalt: "#2563EB" },
      fontFamily: { sans: ['"Manrope Variable"', "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
} satisfies Config;
