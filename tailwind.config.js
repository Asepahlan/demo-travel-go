/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: '#0284c7',
        'primary-dark': '#0369a1',
        secondary: '#0ea5e9',
        accent: '#f59e0b',
      },
    },
  },
  plugins: [],
};
