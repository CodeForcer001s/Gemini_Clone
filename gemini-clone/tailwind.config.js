/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'], // Add Outfit as a custom font family
      },
      colors: {
        // Optionally extend your theme with custom dark mode colors
        darkBackground: '#1a202c',
        darkText: '#e2e8f0',
      },
    },
  },
  plugins: [
    function ({ addComponents }) {
      addComponents({
        '.hide-scrollbar::-webkit-scrollbar': {
          display: 'none',
        },
        '.hide-scrollbar': {
          '-ms-overflow-style': 'none', // for Internet Explorer
          'scrollbar-width': 'none', // for Firefox
        },
      });
    },
  ],
}