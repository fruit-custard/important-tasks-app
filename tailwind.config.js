/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb', // 蓝色主色调
        secondary: '#ffffff', // 白色
        accent: '#8b5cf6', // 紫色点缀
        'primary-light': '#3b82f6',
        'primary-dark': '#1d4ed8',
        'accent-light': '#a78bfa',
        'accent-dark': '#7c3aed',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    require('@tailwindcss/typography'),
  ],
}