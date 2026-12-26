/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './index.tsx', './App.tsx', './styles.ts', './components/**/*.tsx', './pages/**/*.tsx'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Hanken Grotesk Variable"', 'system-ui', 'sans-serif'],
        serif: ['"Bodoni Moda Variable"', 'Didot', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
