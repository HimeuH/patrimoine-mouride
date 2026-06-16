/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        murid: {
          green:  '#1a5c38', // vert islamique / Muridiyya
          gold:   '#c9a84c', // or de Touba
          sand:   '#f5efe0', // pierre saharienne
          dark:   '#0f2218',
          light:  '#faf7f0',
        },
      },
      fontFamily: {
        ui: ['Inter', 'system-ui', 'ui-sans-serif', 'sans-serif'],
        display: ['Playfair Display', 'ui-serif', 'serif'],
      },
      keyframes: {
        fade: { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        'slide-up': {
          '0%': { transform: 'translateY(8px)', opacity: 0 },
          '100%': { transform: 'translateY(0)', opacity: 1 },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
      },
      animation: {
        fade: 'fade 300ms ease-out',
        'slide-up': 'slide-up 350ms ease-out',
        shimmer: 'shimmer 1.5s infinite linear',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

