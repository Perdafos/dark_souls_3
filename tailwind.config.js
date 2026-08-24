/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ash: {
          950: '#0b0a08',
          900: '#131110',
          800: '#1c1916',
          700: '#292420',
        },
        cinder: {
          600: '#3a342c',
          500: '#544b3e',
        },
        bone: {
          200: '#f1ebdf',
          300: '#d8cfc0',
          500: '#a89e8c',
        },
        ember: {
          400: '#e8b65a',
          500: '#d97a2e',
          600: '#c6531e',
          800: '#7a2e12',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', 'serif'],
        body: ['"EB Garamond"', 'serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '0.35em',
      },
    },
  },
  plugins: [],
};
