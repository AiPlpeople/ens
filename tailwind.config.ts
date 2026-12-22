/** @type {import('tailwindcss').Config} */
const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
const scale = (name: string) =>
  Object.fromEntries(steps.map((s) => [s, `oklch(var(--${name}-${s}) / <alpha-value>)`]));

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: scale('background'),
        accent: scale('accent'),
        primary: scale('primary'),
        secondary: scale('secondary'),
        foreground: scale('foreground'),
        brand: { DEFAULT: '#0073BC', dark: '#005A93', light: '#E6F2FA' },
      },
      fontFamily: {
        sans: ['var(--font-body)'],
        body: ['var(--font-body)'],
        heading: ['var(--font-heading)'],
        display: ['var(--font-display)'],
        serif: ['var(--font-heading)'],
        label: ['var(--font-label)'],
      },
    },
  },
  plugins: [],
};