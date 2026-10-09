/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        mirage: ['var(--font-mirage)', 'Georgia', 'serif'],
        montserrat: ['var(--font-montserrat)', 'sans-serif'],
        story: ['var(--font-story)', 'Georgia', 'serif'],
        tech: ['var(--font-tech)', 'sans-serif'],
        sans: ['var(--font-sans)', 'sans-serif'],
      },
      colors: {
        // Vivid Nightfall Palette
        nightfall: {
          dark: '#10002b',
          dark2: '#240046',
          ink: '#3c096c',
          velvet: '#5a189a',
          violet: '#7b2cbf',
          lavender: '#9d4edd',
          mauveMagic: '#c77dff',
          mauve: '#e0aaff',
          card: '#240046',
          elevated: '#3c096c',
          border: '#5a189a',
        },
        // Unified palette aliases for consistent design system
        palette: {
          canvas: '#10002b',
          card: '#240046',
          elevated: '#3c096c',
          border: '#5a189a',
          primary: '#7b2cbf',
          accent: '#9d4edd',
          highlight: '#c77dff',
          light: '#e0aaff',
          carbon: '#10002b',
          hunter: '#5a189a',
          teal: '#9d4edd',
          teal2: '#7b2cbf',
          celadon: '#e0aaff',
        },
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        }
      }
    },
  },
  plugins: [],
}
