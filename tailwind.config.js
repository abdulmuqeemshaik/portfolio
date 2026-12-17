/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pureBlack: "#000000",
        darkCard: "#0d0d0d",
        darkBorder: "#1f1f1f",
        neon: {
          DEFAULT: "#d4ff00", // Vibrant Neon Lime-Yellow for highlights only
          hover: "#bbf43d",
          dim: "rgba(212, 255, 0, 0.12)",
        },
        lightBg: "#ffffff",
        lightCard: "#f8fafc",
        lightBorder: "#e2e8f0",
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'neon': '0 0 25px rgba(212, 255, 0, 0.35)',
        'neon-sm': '0 0 14px rgba(212, 255, 0, 0.25)',
        'card-dark': '0 8px 30px rgba(0, 0, 0, 0.8)',
        'card-light': '0 10px 30px rgba(0, 0, 0, 0.06)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      }
    },
  },
  plugins: [],
}
