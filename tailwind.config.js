/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand manual: Cyan Aqua, Deep Carbon, Pure White, Growth Grey.
        // The themed tokens read CSS variables, so night keeps carbon and cyan
        // and day flips the same class names to a light palette (index.css).
        aqua: '#00CED1',
        // Cyan for text: bright at night, deepened by day so it stays legible.
        tide: 'rgb(var(--tide) / <alpha-value>)',
        carbon: 'rgb(var(--bg) / <alpha-value>)',
        surface: 'rgb(var(--surface) / <alpha-value>)',
        raised: 'rgb(var(--raised) / <alpha-value>)',
        growth: 'rgb(var(--muted) / <alpha-value>)',
        white: 'rgb(var(--fg) / <alpha-value>)',
        frame: 'rgb(var(--frame) / <alpha-value>)',
        dots: 'rgb(var(--dots) / <alpha-value>)',
        // Fixed colours for things that never change with the theme: text on
        // cyan buttons, and anything sitting on the hero photo.
        ink: '#1A1A1B',
        snow: '#FFFFFF',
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
