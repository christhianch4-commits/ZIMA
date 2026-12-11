/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand manual: Cyan Aqua, Deep Carbon, Pure White, Growth Grey.
        aqua: '#00CED1',
        carbon: '#1A1A1B',
        surface: '#222224',
        raised: '#2A2A2D',
        growth: '#A0A0A0',
      },
      fontFamily: {
        display: ['Montserrat', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      maxWidth: {
        page: '1240px',
      },
    },
  },
  plugins: [],
}
