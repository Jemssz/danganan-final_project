/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brandRed: '#E63946',
        brandBlack: '#1D1D1D',
        brandGray: '#2B2B2B',
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
}