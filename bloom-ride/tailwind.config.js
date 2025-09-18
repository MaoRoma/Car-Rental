/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0B1220',
        accent: '#E85D75',
        sage: '#87BBA2',
        sakura: '#F9DDE0',
        cream: '#FCFBF8'
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Plus Jakarta Sans', 'ui-sans-serif', 'system-ui', 'sans-serif']
      },
      boxShadow: {
        elegant: '0 10px 30px -12px rgba(232,93,117,0.35)'
      }
    },
  },
  plugins: [],
}

