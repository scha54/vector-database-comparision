/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'compliance-strong': '#10b981', // Green
        'compliance-partial': '#f59e0b', // Yellow
        'compliance-weak': '#ef4444', // Red
      },
    },
  },
  plugins: [],
}