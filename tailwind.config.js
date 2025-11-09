/** @type {import('tailwindcss').Config} */
export default {
  content: [ 
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",],
  theme: {
    extend: {
  fontFamily: {
     opensans: ['"Open Sans"', 'sans-serif'],
    serif: ["Cormorant Garamond", "serif"],
    sans: ["Open Sans", "sans-serif"],
     instrument: ['"Instrument Sans"', 'sans-serif'],
  },
}

  },
  plugins: [],
}

