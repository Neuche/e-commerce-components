/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./components/**/*.{html,js}",
    "./static/js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#A7144C',  // Main brand color from your site
          light: '#c71d5d',
          dark: '#8a0f3d'
        },
        secondary: {
          DEFAULT: '#ea5b18',  // Accent color from your site
          light: '#ff6b28',
          dark: '#d14a0e'
        },
        dark: '#333333',
        light: '#f8f9fa',
        gray: {
          light: '#f5f5f5',
          DEFAULT: '#e0e0e0',
          dark: '#757575'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Cardo', 'serif']
      },
      container: {
        center: true,
        padding: '1rem',
        screens: {
          sm: '100%',
          md: '100%',
          lg: '1024px',
          xl: '1200px',
          '2xl': '1400px',
        },
      },
    },
  },
  plugins: [],
}
