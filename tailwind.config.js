/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        surface: '#121212',
        'surface-soft': '#1A1A1A',
        mint: '#52FFB8',
        'mint-muted': 'rgba(82, 255, 184, 0.16)',
        border: 'rgba(255, 255, 255, 0.08)',
        foreground: '#F5F5F5',
        muted: '#A3A3A3',
      },
      boxShadow: {
        glow: '0 0 32px rgba(82, 255, 184, 0.22)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.8s linear infinite',
      },
    },
  },
  plugins: [],
};
