/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // CHANGE THIS BACK TO BLUE
        primary: "#0ea5e9", // Sky-500 (Beautiful Bright Blue)
        primaryHover: "#0284c7", // Sky-600 (Darker Blue for hover)
        
        // Keep these if you like the light background
        bgLight: "#f9fafb", 
        cardWhite: "#ffffff",
        textMain: "#111827", 
        textLight: "#6b7280", 
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}