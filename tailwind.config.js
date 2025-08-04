/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        playful: ["Pacifico", "cursive"],
        sans: ["ui-sans-serif", "system-ui"],
      },
    },
  },
  plugins: [],
};
