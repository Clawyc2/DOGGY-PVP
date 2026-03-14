import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#07070f',
        deep: '#0d0d1a',
        panel: '#111122',
        surface: '#181830',
        hov: '#1f1f3d',
        ngreen: '#00e676',
        nred: '#ff1744',
        nyellow: '#ffd600',
        npurple: '#7c4dff',
        ncyan: '#00e5ff',
        dim: '#44446a',
        muted: '#8888bb',
      },
      fontFamily: {
        head: ['var(--font-russo)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      animation: {
        'glitch': 'glitch 5s infinite',
        'marquee': 'marquee 25s linear infinite',
        'blink': 'blink 1s infinite',
        'slidein': 'slidein 0.3s ease forwards',
        'pulse-g': 'pulseG 0.4s ease',
        'pulse-r': 'pulseR 0.4s ease',
      },
      keyframes: {
        glitch: {
          '0%,93%': { transform: 'none', clipPath: 'none' },
          '94%': { transform: 'skewX(-5deg)', clipPath: 'polygon(0 20%,100% 20%,100% 45%,0 45%)' },
          '95%': { transform: 'skewX(4deg) translateX(5px)', clipPath: 'polygon(0 55%,100% 55%,100% 80%,0 80%)' },
          '96%': { transform: 'none', clipPath: 'none' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        blink: { '50%': { opacity: '0.2' } },
        slidein: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseG: {
          '0%,100%': { backgroundColor: 'transparent' },
          '50%': { backgroundColor: 'rgba(0,230,118,0.2)' },
        },
        pulseR: {
          '0%,100%': { backgroundColor: 'transparent' },
          '50%': { backgroundColor: 'rgba(255,23,68,0.2)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
