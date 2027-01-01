/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // The client's palette: black canvas, the purples of the circle, white text, blue for actions. Green stays in the logo.
      colors: {
        ink: { DEFAULT: '#000000', step: '#170E29' },
        plum: '#241741',
        violet: '#6A0DAD',
        lilac: '#B98AF0',
        blue: '#2097FB',
        paper: '#FFFFFF',
        haze: 'rgb(243 243 243 / 0.76)',
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      fontSize: {
        small: ['clamp(0.875rem, 0.85rem + 0.1vw, 0.9375rem)', '1.45'],
        body: ['clamp(1.0625rem, 1rem + 0.25vw, 1.1875rem)', '1.5'],
        lead: ['clamp(1.25rem, 1.1rem + 0.7vw, 1.625rem)', '1.3'],
        head: ['clamp(2rem, 1.3rem + 3.2vw, 4rem)', '0.98'],
      },
      letterSpacing: { display: '-0.045em', text: '-0.01em' },
      spacing: { margin: 'var(--margin)', section: 'clamp(5.5rem, 12vw, 11rem)' },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.23, 1, 0.32, 1)',
        'in-out': 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
    },
  },
  plugins: [],
}
