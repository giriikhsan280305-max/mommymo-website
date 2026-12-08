/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          sage: {
            50: '#ECFDF5',
            100: '#D1FAE5',
            200: '#A7F3D0',
            300: '#34D399',
            400: '#10B981',
            500: '#059669',
            600: '#047857',
            DEFAULT: '#10B981',
          },
          cream: {
            50: '#FFFDF7',
            100: '#FFFBEB',
            200: '#FEF3C7',
            300: '#FDE68A',
            DEFAULT: '#FFFBEB',
          },
          peach: {
            50: '#FFF5F0',
            100: '#FFE4D6',
            200: '#FFC5AD',
            300: '#FF8A65',
            400: '#FF7043',
            500: '#F4511E',
            DEFAULT: '#FF8A65',
          },
          brown: {
            50: '#FAF5F2',
            100: '#F0E4DC',
            200: '#DEC5B6',
            300: '#C49A84',
            400: '#8E5B43',
            500: '#6B3F2A',
            600: '#58311F',
            700: '#432315',
            800: '#2E160B',
            DEFAULT: '#6B3F2A',
          },
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Nunito"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      boxShadow: {
        soft: '0 8px 30px rgba(107, 63, 42, 0.08)',
        warm: '0 14px 32px -8px rgba(16, 185, 129, 0.24), 0 8px 16px -6px rgba(255, 112, 67, 0.22)',
      },
    },
  },
  plugins: [],
};
