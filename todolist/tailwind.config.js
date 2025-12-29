/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        candy: {
          pink: '#FFB3D9',
          light: '#FFDDF4',
          cotton: '#FFE5F1',
          lavender: '#E5D4FF',
          mint: '#D4FFE5',
          peach: '#FFD4C4',
          sky: '#D4E5FF',
          rose: '#FF99CC',
          cream: '#FFF5E5',
        },
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-slower': 'float 10s ease-in-out infinite',
        'wave': 'wave 3s ease-in-out infinite',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        wave: {
          '0%, 100%': { transform: 'translateX(0%)' },
          '50%': { transform: 'translateX(5%)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'candy': '0 4px 20px rgba(255, 179, 217, 0.3)',
        'candy-lg': '0 8px 30px rgba(255, 179, 217, 0.4)',
      },
    },
  },
  plugins: [],
}
