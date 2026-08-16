/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-base': '#030508',
        'surface-tower': '#080e17',
        'surface-card': '#101928',
        'accent-emerald': '#10b981',
        'accent-cyan': '#06b6d4',
        'accent-amber': '#f59e0b',
        'accent-rose': '#ef4444',
        'border-tower': '#1b2a42',
      },
    },
  },
  plugins: [],
}
