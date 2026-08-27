/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#F4F7F5',
          100: '#E4ECE7',
          200: '#C7D7CD',
          500: '#2E5A44',
          600: '#244836',
          700: '#1D3A2C',
          800: '#1A3326',
          900: '#13261C'
        },
        sand: {
          50: '#FAF8F5',
          100: '#F5F2EB',
          200: '#EBE5D8',
          300: '#DECFAF'
        },
        terracotta: {
          500: '#C86D51',
          600: '#B0593E'
        },
        ochre: {
          500: '#D4A373',
          600: '#C08D5B'
        }
      }
    },
  },
  plugins: [],
}
