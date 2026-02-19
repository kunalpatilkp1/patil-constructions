/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors:{
        gold:"#D4AF37",
        blackPrimary:"#0B0B0B"
      }
    },
  },
  plugins: [],
}
