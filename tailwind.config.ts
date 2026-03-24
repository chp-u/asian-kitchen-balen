/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'teal-deep': '#0D7A87',
        'teal-mid': '#1A8F9E',
        'teal-light': '#C8E9ED',
        'brown-dark': '#3B2316',
        'brown-mid': '#6B4228',
        'brown-light': '#A06840',
        'orange-sunset': '#D97026',
        'cream-warm': '#FAF3EA',
        'cream-light': '#FDF8F3',
      },
      fontFamily: {
        'serif-jp': ['"Noto Serif JP"', 'Georgia', 'serif'],
        'sans-jp': ['"Noto Sans JP"', 'Arial', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
}
