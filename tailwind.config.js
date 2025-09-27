/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
       colors: {
        orange: {
          600: '#e26428',
          700: '#cc4c14',
        },
      }
    },
  },
  plugins: [],
}
