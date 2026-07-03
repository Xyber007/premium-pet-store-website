/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#faf8f5',  // Warm off-white
          100: '#f4efe9',
          200: '#e7ded2',
          300: '#d1c0aa',
          400: '#b79e7e',
          500: '#9e7f5e',
          600: '#846447',
          700: '#6c5039',
          800: '#543e2e',
          900: '#281d14', // Deep Cocoa Chocolate
          950: '#150f0a',
        },
        luxury: {
          50: '#faf8f4',   // Champagne Cream Background
          100: '#f6f1e8',  // Soft cream background
          200: '#ebe1d0',
          300: '#d9c7ad',
          400: '#c5a786',
          500: '#c97d5b',  // Warm Terracotta Clay Accent
          600: '#b06544',
          700: '#924d32',
          800: '#753f2a',
          950: '#1c140e',  // Dark Espresso footer background
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Outfit"', '"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in-down': 'fadeInDown 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { transform: 'scale(1)', opacity: '1' },
          '50%': { transform: 'scale(1.05)', opacity: '0.9' },
        }
      }
    },
  },
  plugins: [],
}
