/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Modern Indigo Brand Color
        primary: "#4f46e5", // Indigo-600
        primaryHover: "#4338ca", // Indigo-700
        
        // Backgrounds
        bgLight: "#f9fafb", // Gray-50
        cardWhite: "#ffffff",
        
        // Text
        textMain: "#111827", // Gray-900
        textLight: "#6b7280", // Gray-500
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}