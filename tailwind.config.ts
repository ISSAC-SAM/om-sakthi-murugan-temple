import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Core brand tokens
        'temple-gold': '#C59B27',
        'saffron-accent': '#D95D1E',
        'maroon-deep': '#6E1423',
        'cream-warm': '#FDF8F0',
        // Stitch semantic design tokens
        'light-primary': '#4D0011',
        'light-on-primary': '#FFFFFF',
        'light-primary-container': '#6E1423',
        'light-on-primary-container': '#FFEDEC',
        'light-secondary': '#A43D00',
        'light-on-secondary': '#FFFFFF',
        'light-secondary-container': '#FFDBCD',
        'light-on-secondary-container': '#581D00',
        'light-tertiary': '#5A4300',
        'light-on-tertiary': '#FFFFFF',
        'light-tertiary-container': '#FFEFD2',
        'light-on-tertiary-container': '#251A00',
        'light-background': '#FEF9F1',
        'light-on-background': '#1D1C17',
        'light-surface': '#FEF9F1',
        'light-surface-container-lowest': '#FFFFFF',
        'light-surface-container-low': '#F8F3EB',
        'light-surface-container': '#F2EDE5',
        'light-surface-container-high': '#ECE8E0',
        'light-on-surface': '#1D1C17',
        'light-surface-variant': '#F9DCDC',
        'light-on-surface-variant': '#564242',
        'light-outline': '#897172',
        'light-outline-variant': '#DCC0C0',
        // Existing palette scale retained for continuity
        maroon: {
          950: '#2f070d',
          900: '#4a0e17',
          800: '#631320',
          700: '#7c1929',
        },
        saffron: {
          400: '#f48436',
          500: '#e86a17',
          600: '#c85208',
        },
        cream: {
          50: '#fdf8ef',
          100: '#f7ebd7',
          200: '#edd8b7',
        },
        gold: {
          300: '#edd079',
          400: '#e0b341',
          500: '#c89623',
          600: '#a17412',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', '"Noto Sans Tamil"', 'Georgia', 'serif'],
        headline: ['"Cormorant Garamond"', '"Noto Sans Tamil"', 'Georgia', 'serif'],
        title: ['"Cormorant Garamond"', '"Noto Sans Tamil"', 'Georgia', 'serif'],
        body: ['"Lato"', '"Noto Sans Tamil"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        label: ['"Lato"', '"Noto Sans Tamil"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        tamil: ['"Noto Sans Tamil"', '"Lato"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Lato"', '"Noto Sans Tamil"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', '"Noto Sans Tamil"', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
