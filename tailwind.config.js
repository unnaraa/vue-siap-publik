/** @type {import('tailwindcss').Config} */
export default {
  content: [
      "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#ffffff',
        secondary: '#f1f5f9',
      },
      boxShadow: {
        soft: '0 18px 40px -25px rgba(15, 23, 42, 0.35)',
      },
    },
  },
  plugins: [],
}
