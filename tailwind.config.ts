import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef3ee',
          100: '#fde0d5',
          200: '#fbc0aa',
          300: '#f99a7a',
          400: '#f66135',
          500: '#f66135',
          600: '#d94a22',
          700: '#b3381a',
          800: '#8c2912',
          900: '#661d0d',
        },
        secondary: {
          50: '#e8f4fd',
          100: '#c5e3fa',
          200: '#91bcf4',
          300: '#5d9aed',
          400: '#1a73e8',
          500: '#1a73e8',
          600: '#155cc2',
          700: '#10479c',
          800: '#0c3376',
          900: '#082050',
        },
        accent: {
          50: '#e8f8f2',
          100: '#c5ede0',
          200: '#8fd5bf',
          300: '#59bd9d',
          400: '#16a87a',
          500: '#16a87a',
          600: '#128d65',
          700: '#0e7251',
          800: '#0a573d',
          900: '#063d2a',
        },
      },
      fontFamily: {
        heading: ['Inter Variable', 'Inter', 'sans-serif'],
        body: ['Inter Variable', 'Inter', 'sans-serif'],
      },
      fontSize: {
        xs: '0.75rem',
        sm: '0.8125rem',
        md: '0.875rem',
        lg: '1rem',
        xl: '1.125rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '1.875rem',
        '5xl': '2rem',
        '6xl': '3.5rem',
        '7xl': '3rem',
        '8xl': '4rem',
        '9xl': '5rem',
        '10xl': '6rem',
      },
      maxWidth: {
        'container-sm': '640px',
        'container-md': '768px',
        'container-lg': '1024px',
        'container-xl': '1280px',
        'container-2xl': '1536px',
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
