/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,ts,tsx}",
    "./src/**/*.{js,ts,tsx}",   // 🔥 THIS WAS MISSING
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        card: "#1e293b",
        darkbg: "#0f172a",
      },
    },
  },
  plugins: [],
};
