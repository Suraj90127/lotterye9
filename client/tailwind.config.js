/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      keyframes: {
        "up-down": {
          "0%, 100%": { transform: "scale(0.8)" },
          "50%": { transform: "scale(1)" },
        },
        scrollSlow: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        scrollFast: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "up-down": "up-down 0.5s ease-in-out infinite",
        "scroll-slow": "scrollSlow 8s linear infinite",
        "scroll-fast": "scrollFast 8s linear infinite",
      },
      backgroundImage: {
        "custom-radial-gradient":
          "radial-gradient(circle at 100% 0, var(--bg-nav) 9px, var(--bg-color-l) 3px)",
      },
    },
  },
  plugins: [],
};
