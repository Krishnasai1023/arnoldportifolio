/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        hand: ['Caveat', 'cursive'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', '"Liberation Mono"', '"Courier New"', 'monospace'],
      },
      colors: {
        desk: {
          bg: '#ffca78',
          subtle: '#ffe3b0',
          dark: '#2b1a05',
          card: '#fffdfa',
          accent: '#c33b2a',
          note: '#fff066',
          stamp: '#cbb8d9',
        },
      },
      boxShadow: {
        'brutal': '8px 8px 0 rgba(43,26,5,0.25)',
        'brutal-solid': '6px 6px 0 #2b1a05',
        'brutal-lg': '10px 10px 0 #2b1a05',
        'card-lift': '0 4px 8px rgba(43,26,5,0.08), 0 16px 32px -6px rgba(43,26,5,0.2), 0 32px 64px -12px rgba(43,26,5,0.22)',
        'card-hover': '0 6px 12px rgba(43,26,5,0.1), 0 24px 48px -8px rgba(43,26,5,0.28), 0 48px 88px -16px rgba(43,26,5,0.3)',
      },
      animation: {
        'ticker': 'ticker 35s linear infinite',
        'ticker-reverse': 'ticker-reverse 35s linear infinite',
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'ticker-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
    },
  },
  plugins: [],
};
