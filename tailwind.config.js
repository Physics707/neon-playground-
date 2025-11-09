/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0b1220",
        panel: "#0f172a",
        neon: {
          cyan: "#22d3ee",
          blue: "#60a5fa",
          pink: "#f472b6",
        },
      },
      boxShadow: {
        neon: "0 0 18px rgba(34,211,238,.45), inset 0 0 10px rgba(96,165,250,.25)",
      },
    },
  },
  plugins: [],
};
