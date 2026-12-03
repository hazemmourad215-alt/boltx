/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { obsidian: '#070410', midnight: '#0F0722', violet: '#7C3AED', neon: '#A855F7', magenta: '#D946EF' },
      fontFamily: {
        display: ['Orbitron', 'sans-serif'],
        body: ['Cairo', '"Chakra Petch"', 'sans-serif'],
        arabic: ['Cairo', 'sans-serif'],
      },
      boxShadow: {
        neon: '0 0 24px rgba(168,85,247,.55), inset 0 0 12px rgba(168,85,247,.15)',
        magenta: '0 0 30px rgba(217,70,239,.6)',
      },
      keyframes: {
        'pulse-ring': { '0%': { transform: 'scale(1)', opacity: '.7' }, '100%': { transform: 'scale(1.5)', opacity: '0' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        sheen: { '0%': { transform: 'translateX(-120%)' }, '100%': { transform: 'translateX(120%)' } },
        bar: { '0%,100%': { transform: 'scaleY(.35)' }, '50%': { transform: 'scaleY(1)' } },
      },
      animation: {
        'pulse-ring': 'pulse-ring 1.4s ease-out infinite',
        float: 'float 5s ease-in-out infinite',
        bar: 'bar 1.2s ease-in-out infinite',
        sheen: 'sheen 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
