/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    // Dark styles apply inside any element with the "dark" class (the home page today).
    darkMode: 'selector',
    theme: {
      extend: {
        colors: {
          night: { 950: '#060d1b', 900: '#0b1628', 800: '#13223d' },
        },
        fontFamily: {
          sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
          serif: ['"Cormorant Garamond"', '"Times New Roman"', 'serif'],
          mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
          display: ['"Cormorant Garamond"', '"Times New Roman"', 'serif'],
        },
      },
    },
    plugins: [],
  }