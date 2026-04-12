/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{tsx,ts}"],
  theme: {
    extend: {
      fontFamily: {
        headline: ["Inter", "sans-serif"],
        body: ["Space Grotesk", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      colors: {
        violet: "#8b5cf6",
        "violet-dim": "#d0bcff",
        amber: "#ffb95f",
        "amber-bright": "#f59e0b",
        ghost: { lowest:"#0e0e0e", low:"#1b1b1b", base:"#131313", high:"#2a2a2a", highest:"#353535" }
      },
      borderRadius: { DEFAULT:"0px", lg:"0px", xl:"0px" },
    }
  },
  plugins: [],
}