import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Iowan Old Style"', '"Palatino Linotype"', 'Palatino', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          50:  '#f7f7f8',
          100: '#eeeef1',
          200: '#d9dade',
          300: '#b6b8bf',
          400: '#878a93',
          500: '#5d6068',
          600: '#3d3f45',
          700: '#26282d',
          800: '#16171a',
          900: '#0b0c0e',
        },
        forest: {
          50:  '#f2f8f5',
          100: '#d8eddf',
          200: '#b0d9bf',
          300: '#7fbf98',
          400: '#4da070',
          500: '#2d8455',
          600: '#1a6b4a',
          700: '#155840',
          800: '#104836',
          900: '#0c3a2b',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
