/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        accent: {
          DEFAULT: '#FF3333',
          light: '#FF5555',
          dark: '#CC2222',
        },
        dark: {
          bg: '#000000',
          surface: '#1a1a1a',
          card: '#2a2a2a',
          text: '#ffffff',
          muted: '#888888',
        },
        light: {
          bg: '#ffffff',
          surface: '#f8f9fa',
          card: '#ffffff',
          text: '#1a1a1a',
          muted: '#6b7280',
        }
      },
      fontFamily: {
        'inter': ['Inter-Regular'],
        'inter-medium': ['Inter-Medium'],
        'inter-bold': ['Inter-Bold'],
      },
    },
  },
  plugins: [],
}