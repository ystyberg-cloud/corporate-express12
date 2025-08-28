
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-navy': '#0b2545',
        'brand-teal': '#2a9d8f',
        'brand-gray': '#6b7280'
      },
    },
  },
  plugins: [],
}
