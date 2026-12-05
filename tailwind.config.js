/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f7f5f0',
        ink: '#1d2925',
        muted: '#68766e',
        forest: '#244f43',
        sage: '#b8d5bd',
        coral: '#e26754',
        sand: '#eee8dc',
        error: '#c9574f',
      },
      boxShadow: {
        card: '0 18px 50px rgba(36, 57, 48, .08)',
      },
    }
  },
  plugins: [],
};
