/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#17213b',
        muted: '#77819a',
        brand: '#635bff',
      },
      boxShadow: {
        card: '0 12px 40px rgba(31, 41, 72, 0.06)',
      },
    },
  },
  plugins: [],
};
