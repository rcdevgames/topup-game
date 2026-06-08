/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Mario Bros inspired palette
        'mario-red': '#DC2626',
        'mario-red-dark': '#B91C1C',
        'mario-green': '#22C55E',
        'mario-green-dark': '#16A34A',
        'mario-brown': '#92400E',
        'mario-brown-light': '#D97706',
        'coin-gold': '#FACC15',
        'coin-gold-dark': '#EAB308',
        'sky-blue': '#0EA5E9',
        'sky-light': '#7DD3FC',
        'sky-lighter': '#BAE6FD',
        // Keep original colors for compatibility
        'primary-dark': '#35374B',
        'primary-medium': '#344955',
        'primary-light': '#50727B',
        'success': '#78A083',
        'text-primary': '#1F2937',
        'text-secondary': '#6B7280',
      },
      fontFamily: {
        'pixel': ['"Press Start 2P"', 'cursive'],
        'pixel-body': ['VT323', 'monospace'],
      },
      boxShadow: {
        'pixel': '4px 4px 0px 0px #000000',
        'pixel-sm': '2px 2px 0px 0px #000000',
        'pixel-lg': '6px 6px 0px 0px #000000',
        'pixel-inset': 'inset 4px 4px 0px 0px #000000',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'float-delayed': 'float 3s ease-in-out 1.5s infinite',
        'bounce-slow': 'bounce 2s infinite',
        'spin-coin': 'coinSpin 1s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        coinSpin: {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(360deg)' },
        },
      },
    },
  },
  plugins: [],
}