/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        geoGreen: {
          DEFAULT: '#1B4D3E',
          light: '#2C6E58',
          dark: '#0D2B22',
        },
        geoBlue: {
          DEFAULT: '#2C3E50',
          light: '#34495E',
        },
        geoGold: {
          DEFAULT: '#F39C12',
          dim: '#D68910',
        },
        geoPaper: '#F5F7FA',
        // Government/Enterprise palette
        govBlue: '#0f3460',
        govGray: '#e8e8e8',
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'system-ui', 'sans-serif'],
        serif: ['Merriweather', 'serif'],
      },
      boxShadow: {
        legal: '0 4px 6px -1px rgba(27, 77, 62, 0.1), 0 2px 4px -1px rgba(27, 77, 62, 0.06)',
      }
    },
  },
  plugins: [],
}
