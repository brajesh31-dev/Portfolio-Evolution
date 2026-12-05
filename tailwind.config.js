/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F5F3ED", // Warm beige
        primary: "#1A1A1A", // Off-black
        accent: "#C06C54", // Terracotta / Copper
        "accent-ink": "#87412E",
        border: "#D1CEC7", // Magazine grid border
        surface: "#EAE7E0", // Slightly darker beige for cards
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        display: ['Anton', 'sans-serif'], // Very heavy condensed font
      },
      animation: {
        'spin-slow': 'spin 15s linear infinite',
      }
    },
  },
  plugins: [],
}

