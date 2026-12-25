/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'soft-pink':   '#F8E8EC',
        'rose-pink':   '#B85C78',
        'warm-ivory':  '#F9F5F2',
        'deep-rose':   '#754B50',
        'dusty-beige': '#D9B8A7',
        'text-main':   '#30272A',
        'muted':       '#897D80',
      },
      fontFamily: {
        arabic: ['Cairo', 'sans-serif'],
        latin:  ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
