/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          900: '#0f1f36',
          800: '#1e3a5f',
          700: '#2b4c75',
          600: '#3a6ea5',
          50: '#f0f7ff',
        },
        accent: {
          teal: '#10b981',
          orange: '#f97316',
        },
        gray: {
          850: '#1f2937',
          900: '#111827',
        },
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
        card: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        glow: '0 0 15px rgba(58, 110, 165, 0.2)',
      },
      animation: {
        'spin': 'spin 1s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}