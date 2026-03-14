import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0a0a0f',
        panel: '#111118',
        card: '#1a1a28',
        border: 'rgba(255,255,255,0.06)',
        green: '#16a34a',
        'green-bright': '#22c55e',
        red: '#dc2626',
        'red-bright': '#ef4444',
        yellow: '#fbbf24',
        purple: '#7c3aed',
        cyan: '#06b6d4',
        muted: '#6b7280',
        sub: '#9ca3af',
      },
      fontFamily: {
        head: ['var(--font-russo)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      keyframes: {
        slideUp: {
          from: { transform: 'translateY(100%)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        blink: { '50%': { opacity: '0.15' } },
        pulseBuy: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(22,163,74,0)' },
          '50%': { boxShadow: '0 0 0 6px rgba(22,163,74,0.2)' },
        },
        pulseSell: {
          '0%,100%': { boxShadow: '0 0 0 0 rgba(220,38,38,0)' },
          '50%': { boxShadow: '0 0 0 6px rgba(220,38,38,0.2)' },
        },
        glitch: {
          '0%,92%': { transform: 'none' },
          '93%': { transform: 'skewX(-6deg) translateX(3px)' },
          '94%': { transform: 'skewX(4deg) translateX(-2px)' },
          '95%': { transform: 'none' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        slideInItem: {
          from: { opacity: '0', transform: 'translateX(-8px)' },
          to: { opacity: '1', transform: 'translateX(0)' },
        },
      },
      animation: {
        'slide-up': 'slideUp 0.35s cubic-bezier(0.32,0.72,0,1)',
        'fade-in': 'fadeIn 0.25s ease',
        'blink': 'blink 1.2s infinite',
        'pulse-buy': 'pulseBuy 2s infinite',
        'pulse-sell': 'pulseSell 2s infinite',
        'glitch': 'glitch 7s infinite',
        'marquee': 'marquee 28s linear infinite',
        'item-in': 'slideInItem 0.25s ease forwards',
      },
    },
  },
  plugins: [],
}
export default config
