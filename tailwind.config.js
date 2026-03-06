/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: process.env.PRIMARY_COLOR || '#FFB800',     /* {{PRIMARY_COLOR}} */
        secondary: process.env.SECONDARY_COLOR || '#00BFA6', /* {{SECONDARY_COLOR}} */
        'bg-dark': '#1A1A2E',
        'bg-light': '#F4F1F8',
        'card-dark': '#24243e',
        'border-dark': '#34344A',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}
