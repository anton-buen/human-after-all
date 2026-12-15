/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        mahogany: 'var(--mahogany)',
        terracotta: 'var(--terracotta)',
        cream: 'var(--cream)',
        charcoal: 'var(--charcoal)',
        desk: '#1A1716',
      },
      fontFamily: {
        display: ['"Libre Baskerville"', 'Georgia', 'serif'],
        body: ['"Lora"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      width: {
        letter: '8.5in',
      },
      height: {
        letter: '11in',
      },
    },
  },
  plugins: [],
};