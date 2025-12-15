/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // <--- Important : on inclut .ts et .tsx
  ],
  theme: {
    extend: {
      colors: {
        primary: '#F8F9FB',
        secondary: '#FFFFFF',
        accent: {
          DEFAULT: '#007BFF',
          hover: '#0056b3',
          light: '#E6F2FF',
        },
        subtle: '#E9ECEF',
        text: {
          primary: '#212529',
          secondary: '#6C757D',
        },
        status: {
          online: '#28A745',
          error: '#DC3545',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}