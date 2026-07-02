import type { Config } from 'tailwindcss'
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './hooks/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Poppins', 'sans-serif'] },
      colors: {
        cream: '#F8F5EF',
        crimson: {
          DEFAULT: '#C41E1E',
          dark: '#7F1D1D',
          light: '#FEF2F2',
        },
        ink: '#0D1117',
      },
    },
  },
  plugins: [],
}
export default config
