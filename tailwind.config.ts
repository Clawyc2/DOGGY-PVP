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
        hover: '#1f1f3d',
        green: '#00e676',
        red: '#ff1744',
        yellow: '#ffd600',
        purple: '#7c4dff',
        cyan: '#00e5ff',
      },
      fontFamily: {
        head: ['var(--font-russo)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      borderColor: {
        DEFAULT: 'rgba(124,77,255,0.18)',
      },
    },
  },
  plugins: [],
}

export default config
