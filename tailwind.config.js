/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        pink: {
          50:  '#fff0f6',
          100: '#ffe0ee',
          200: '#ffc2dd',
          300: '#ff94c0',
          400: '#ff5a9d',
          500: '#f72d7b',
          600: '#e0105e',
          700: '#bc0a4e',
          800: '#9c0c45',
          900: '#830e3f',
        },
        lavender: {
          50:  '#f8f5ff',
          100: '#f0ebff',
          200: '#e2d9ff',
          300: '#ccbbff',
          400: '#b090ff',
          500: '#9563f5',
          600: '#8040eb',
          700: '#6e2ed4',
          800: '#5c27ae',
          900: '#4c238d',
        },
        rose: {
          blush: '#fde8ef',
          petal: '#f9c6d8',
          mist:  '#fdf2f8',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card':  '0 2px 15px -3px rgba(247,45,123,0.07), 0 10px 20px -2px rgba(247,45,123,0.04)',
        'float': '0 8px 30px rgba(149,99,245,0.12)',
      },
      backgroundImage: {
        'gradient-beauty': 'linear-gradient(135deg, #fde8ef 0%, #f0ebff 100%)',
        'gradient-card':   'linear-gradient(135deg, #fff0f6 0%, #f8f5ff 100%)',
      },
      animation: {
        'fade-in':    'fadeIn 0.5s ease-out',
        'slide-up':   'slideUp 0.4s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:    { '0%': { opacity: '0' },                             '100%': { opacity: '1' } },
        slideUp:   { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        pulseSoft: { '0%,100%': { opacity: '1' }, '50%': { opacity: '0.6' } },
      },
    },
  },
  plugins: [],
}
