/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'ui-serif', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: {
          DEFAULT: '#faf8f5',
          dark: '#f0ebe3',
        },
        gold: {
          DEFAULT: '#c9a227',
          soft: '#e8d48a',
        },
        forest: {
          DEFAULT: '#2d4a3e',
          light: '#3d6354',
        },
        rose: '#b76e79',
        ink: '#1c1917',
        muted: '#78716c',
      },
    },
  },
  plugins: [],
}
