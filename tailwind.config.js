/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        burgundy: {
          deep: '#250710',
          wine: '#430C1D',
          cherry: '#5A102A',
          DEFAULT: '#430C1D'
        },
        champagne: {
          gold: '#D7B77B',
          soft: '#E9D6AE',
          DEFAULT: '#D7B77B'
        },
        ivory: {
          light: '#FFFDF9',
          DEFAULT: '#F4EEE5',
          marble: '#E7DCCE'
        },
        rose: {
          muted: '#B88991'
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Playfair Display', 'Georgia', 'serif'],
        cinzel: ['"Cinzel"', 'serif'],
        sans: ['"Montserrat"', 'sans-serif'],
        script: ['"Great Vibes"', 'cursive']
      },
      boxShadow: {
        'glass-sm': '0 8px 32px 0 rgba(37, 7, 16, 0.37)',
        'glass-gold': '0 8px 32px 0 rgba(215, 183, 123, 0.25)',
        'glass-glow': '0 0 50px -10px rgba(215, 183, 123, 0.3)'
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
