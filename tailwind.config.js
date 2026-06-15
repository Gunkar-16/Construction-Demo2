/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#0F1115',
        'charcoal-dark': '#080A0C',
        orange: {
          DEFAULT: '#FF7A00',
          light: '#FF9A30',
          pale: '#FFB347',
        },
        cream: '#F0EDE8',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
