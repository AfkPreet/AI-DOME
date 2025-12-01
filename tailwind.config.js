/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'brand-primary': '#0F172A',
        'brand-accent': '#4F46E5',
        'brand-muted': '#E2E8F0'
      }
    }
  },
  plugins: []
};
