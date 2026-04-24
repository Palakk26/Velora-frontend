/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          DEFAULT: '#C29B62',
          light: '#D4AF37',
          dark: '#A67C00'
        },
        cream: {
          DEFAULT: '#FAF8F5',
          dark: '#F0EBE1'
        },
        primary: '#1A1A1A',
        secondary: '#555555'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif']
      }
    },
  },
  plugins: [],
}
