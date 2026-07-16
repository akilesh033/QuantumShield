/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          navy: '#050714',
          navyLight: '#0d1127',
          blue: '#0a84ff',
          cyan: '#00f0ff',
          azure: '#0055ff',
          purple: '#bf5af2',
          purpleDark: '#5e1bbf',
          emerald: '#30d158',
          amber: '#ff9f0a',
          red: '#ff375f',
          gray: '#8e8e93',
          darkGray: '#1c1c1e',
        }
      },
      fontFamily: {
        sans: ['SF Pro Display', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-cyan': 'glowCyan 3s ease-in-out infinite alternate',
        'glow-purple': 'glowPurple 4s ease-in-out infinite alternate',
        'grid-drift': 'gridDrift 20s linear infinite',
        'laser': 'laser 6s linear infinite',
        'flicker': 'flicker 0.15s infinite',
        'aurora': 'aurora 15s ease infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        glowCyan: {
          '0%': { boxShadow: '0 0 5px rgba(0, 240, 255, 0.2), 0 0 10px rgba(0, 240, 255, 0.1)' },
          '100%': { boxShadow: '0 0 20px rgba(0, 240, 255, 0.6), 0 0 30px rgba(0, 240, 255, 0.3)' },
        },
        glowPurple: {
          '0%': { boxShadow: '0 0 5px rgba(191, 90, 242, 0.2), 0 0 10px rgba(191, 90, 242, 0.1)' },
          '100%': { boxShadow: '0 0 20px rgba(191, 90, 242, 0.6), 0 0 30px rgba(191, 90, 242, 0.3)' },
        },
        gridDrift: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '0 40px' },
        },
        laser: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        aurora: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}
