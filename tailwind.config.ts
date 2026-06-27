import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          green: '#00FF00',
          purple: '#9D4EDD',
          cyan: '#00D9FF',
          pink: '#FF006E',
          yellow: '#FFBE0B'
        },
        glass: {
          light: 'rgba(255, 255, 255, 0.08)',
          dark: 'rgba(0, 0, 0, 0.4)'
        }
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px'
      },
      animation: {
        'pulse-neon': 'pulse-neon 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite'
      },
      keyframes: {
        'pulse-neon': {
          '0%, 100%': { opacity: '1', boxShadow: '0 0 20px rgba(0, 255, 0, 0.5)' },
          '50%': { opacity: '0.8', boxShadow: '0 0 40px rgba(0, 255, 0, 0.8)' }
        },
        'glow': {
          '0%, 100%': { textShadow: '0 0 10px rgba(0, 255, 0, 0.5)' },
          '50%': { textShadow: '0 0 20px rgba(0, 255, 0, 0.8)' }
        }
      }
    }
  },
  plugins: []
}

export default config
