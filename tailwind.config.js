/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#54258F',
          deep: '#3D1A69',
          light: '#7544B8',
          lavender: '#BCA1E8',
          soft: '#F4EFFB',
          ink: '#252033',
          muted: '#777184',
          border: '#E9E1F3',
          gold: '#D6A86C',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
