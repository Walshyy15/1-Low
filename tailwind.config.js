/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#070a12',
        card: '#101522',
        panel: '#151b2b',
        border: '#253047',
        primary: '#6ee7f9',
        accent: '#a78bfa',
        muted: '#93a4bd',
        safe: '#34d399',
        moderate: '#fbbf24',
        advanced: '#fb7185'
      },
      boxShadow: { glow: '0 0 40px rgba(110, 231, 249, 0.10)' }
    }
  },
  plugins: []
};
