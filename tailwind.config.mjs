/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Palet Warna Brand Mommymo
        brand: {
          cream: {
            50: '#FDFBF7',
            100: '#FAF4EC',
            200: '#F5E8D8',
            300: '#EED7BE',
            DEFAULT: '#FAF4EC',
          },
          pink: {
            50: '#FDF2F4',
            100: '#FCE7EC',
            200: '#F8BFCB',
            300: '#F497AA',
            DEFAULT: '#FCE7EC',
          },
          peach: {
            50: '#FFF7F2',
            100: '#FFEBDC',
            200: '#FFD4B8',
            300: '#FFB684',
            DEFAULT: '#FFEBDC',
          },
          brown: {
            100: '#DFD1C7',
            200: '#C4AEA0',
            400: '#8C5E47',
            500: '#754B35',
            600: '#5C3826',
            800: '#3D2418',
            DEFAULT: '#754B35',
          },
        },
      },
      fontFamily: {
        sans: ['Quicksand', 'Nunito', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Comfortaa', 'Quicksand', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(140, 94, 71, 0.08)',
        warm: '0 10px 25px -5px rgba(244, 151, 170, 0.2), 0 8px 10px -6px rgba(255, 159, 104, 0.15)',
      },
    },
  },
  plugins: [],
};

