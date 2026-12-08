/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  corePlugins: {
    container: false,
  },
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#F5F0E8',
          100: '#E8E0D0',
          200: '#D4C8A8',
          300: '#B8A888',
          400: '#948468',
          500: '#7A6B4D',
          600: '#5E523A',
          700: '#443D2C',
          800: '#2E281E',
          900: '#1A1810',
          950: '#0F0F0F',
        },
        amber: {
          50: '#FFF8ED',
          100: '#FFEDD0',
          200: '#FFD8A0',
          300: '#FFC06B',
          400: '#FFA63D',
          500: '#FF8F1A',
          600: '#D4A843',
          700: '#A87D2E',
          800: '#7D5C22',
          900: '#5E451A',
        },
        sage: {
          50: '#F0F4F0',
          100: '#DCE8DC',
          200: '#B8D0B8',
          300: '#8FA88F',
          400: '#6B7C6B',
          500: '#525E52',
          600: '#3E463E',
          700: '#2D332D',
          800: '#1E221E',
          900: '#121512',
        },
        surface: {
          50: '#F5F0E8',
          100: '#E8E0D0',
          200: '#D4C8A8',
          300: '#B8A888',
          400: '#948468',
          500: '#7A6B4D',
          600: '#5E523A',
          700: '#443D2C',
          800: '#2E281E',
          900: '#1A1810',
          950: '#0F0F0F',
        },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      fontSize: {
        'display-xs': ['clamp(2.5rem, 5vw + 1rem, 4rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display-sm': ['clamp(3rem, 6vw + 1rem, 5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-md': ['clamp(3.5rem, 7vw + 1rem, 6rem)', { lineHeight: '1', letterSpacing: '-0.04em' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.03)',
        'card-hover': '0 4px 12px -2px rgb(0 0 0 / 0.08), 0 2px 6px -2px rgb(0 0 0 / 0.04)',
        'cta': '0 4px 16px -4px rgb(212 168 67 / 0.35), 0 2px 8px -2px rgb(212 168 67 / 0.2)',
        'cta-hover': '0 8px 24px -4px rgb(212 168 67 / 0.45), 0 4px 12px -2px rgb(212 168 67 / 0.25)',
      },
      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
      },
      transitionTimingFunction: {
        'expo-out': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.19, 1, 0.22, 1) forwards',
        'fade-in': 'fadeIn 0.6s cubic-bezier(0.19, 1, 0.22, 1) forwards',
        'slide-up': 'slideUp 0.7s cubic-bezier(0.19, 1, 0.22, 1) forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};