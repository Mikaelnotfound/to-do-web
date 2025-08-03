/** @type {import('tailwindcss').Config} */
module.exports = {
   content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'background': '#1A1A1A',
        'primary': '#2A2A2A',
        'accent': '#3E82F7',
        'text-primary': '#FFFFFF',
        'text-secondary': '#A9A9A9',
      }
    },
  },
}