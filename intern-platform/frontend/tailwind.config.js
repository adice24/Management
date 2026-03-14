/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          base: '#09090b',
          surface: '#0f0f13',
          elevated: '#18181d',
          hover: '#1f1f26',
        },
        border: {
          DEFAULT: '#27272a',
          hover: '#3f3f46',
        },
        accent: {
          primary: '#f97316',
          'primary-hover': '#ea580c',
          'primary-muted': 'rgba(249, 115, 22, 0.15)',
          success: '#22c55e',
          'success-muted': 'rgba(34, 197, 94, 0.15)',
          warning: '#eab308',
          'warning-muted': 'rgba(234, 179, 8, 0.15)',
          danger: '#ef4444',
          'danger-muted': 'rgba(239, 68, 68, 0.15)',
        },
        text: {
          primary: '#fafafa',
          secondary: '#a1a1aa',
          tertiary: '#71717a',
          muted: '#52525b',
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      boxShadow: {
        glow: '0 0 20px rgba(249,115,22,0.2)',
        'glow-lg': '0 0 40px rgba(249,115,22,0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out forwards',
      }
    },
  },
  plugins: [],
}
