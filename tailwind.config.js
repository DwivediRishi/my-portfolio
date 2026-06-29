/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          900: '#0a1024',
          800: '#0e1630',
          700: '#15203f',
          600: '#1d2b50',
          500: '#2a3b66',
          400: '#3d5286',
        },
        gold: {
          DEFAULT: '#ffcf3f',
          400: '#ffe27a',
          600: '#f0a91e',
        },
        grass: '#5bbf63',
        sky: '#6fc3ff',
        candy: '#ff6b9d',
        mint: '#36e0b0',
        sun: '#ff9f43',
      },
      fontFamily: {
        display: ['"Baloo 2"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 18px 50px -12px rgba(0,0,0,0.6)',
        gold: '0 0 0 2px rgba(255,207,63,0.5), 0 0 30px rgba(255,207,63,0.35)',
      },
      keyframes: {
        bob: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        pop: { '0%': { transform: 'scale(0.6)', opacity: '0' }, '70%': { transform: 'scale(1.08)' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        floatUp: { '0%': { transform: 'translateY(0)', opacity: '1' }, '100%': { transform: 'translateY(-46px)', opacity: '0' } },
        spinCoin: { '0%': { transform: 'rotateY(0deg)' }, '100%': { transform: 'rotateY(360deg)' } },
        shine: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        bob: 'bob 2.4s ease-in-out infinite',
        pop: 'pop 0.4s cubic-bezier(0.18,1.25,0.4,1) both',
        floatUp: 'floatUp 1s ease-out forwards',
        spinCoin: 'spinCoin 1.6s linear infinite',
        shine: 'shine 2.5s linear infinite',
      },
    },
  },
  plugins: [],
}
