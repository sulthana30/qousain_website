/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f6f8f6',
          100: '#e3e9e3',
          200: '#c7d4c7',
          300: '#a1b5a1',
          400: '#7a9479',
          500: '#5f7a5e',
          600: '#4a614a',
          700: '#3d4f3d',
          800: '#333f33',
          900: '#2b352b',
        },
        forest: {
          50: '#f0f7f4',
          100: '#dceee3',
          200: '#badcc9',
          300: '#8fc3a7',
          400: '#61a382',
          500: '#418765',
          600: '#2f6c50',
          700: '#265741',
          800: '#214636',
          900: '#1c3a2d',
        },
        cream: {
          50: '#fdfcfb',
          100: '#faf8f5',
          200: '#f5f1ea',
          300: '#ede7dc',
          400: '#e3d9c8',
          500: '#d4c4a8',
          600: '#c0a882',
          700: '#a88d64',
          800: '#8a7355',
          900: '#715f48',
        },
      },
    },
  },
  plugins: [],
};
