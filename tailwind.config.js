/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ember: {
          50: '#FDF3EC',
          100: '#FAE3D4',
          200: '#F5C3A5',
          300: '#EE9B6E',
          400: '#E5753F',
          500: '#D95B22',
          600: '#C74A18',
          700: '#A53A14',
          800: '#7E2E13',
          900: '#4A1B0C',
        },
        amberheat: {
          100: '#FFF6DE',
          200: '#FEE9AE',
          300: '#FDD75F',
          400: '#F7C12C',
          500: '#E8A411',
        },
        espresso: {
          700: '#2A1D16',
          800: '#1E1310',
          900: '#140C09',
          950: '#0C0705',
        },
        cream: {
          50: '#FBF6EC',
          100: '#F5EDE0',
          200: '#EADFCB',
        },
        success: { 500: '#4C8A3F', 600: '#3B6E31' },
        warning: { 400: '#F7C12C', 500: '#DDA000' },
        danger: { 500: '#C23A2B', 600: '#9E2B1F' },
      },
      fontFamily: {
        display: ['Archivo', 'Archivo Black', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
      },
    },
  },
  plugins: [],
};
