/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
      colors: {
        warm: {
          terracotta: '#D67A5A',
          coral: '#FF9E80',
          clay: '#C96F53',
          sand: '#F5E6D3',
          cream: '#FAF6F2',
          brown: '#5C4632',
          darkBrown: '#4A3828',
        },
        neon: {
          cyan: '#00F0FF',
          purple: '#BC13FE',
          bg: '#0A0A0F',
        }
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(150, 110, 80, 0.06)',
        'glow': '0 0 15px rgba(214, 122, 90, 0.3)',
        'neon': '0 0 10px #00F0FF, 0 0 20px rgba(0, 240, 255, 0.2)',
      }
    },
  },
  plugins: [],
}
