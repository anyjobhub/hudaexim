/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // ── Primary: Saffron Amber ──────────────────────
        amber: {
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        // ── Secondary: Emerald Green ─────────────────────
        emerald: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
        // ── Highlight: Sky Blue ──────────────────────────
        sky: {
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
        },
        // ── Background: Deep Navy ────────────────────────
        navy: {
          1000: '#03050e',
          950:  '#050914',
          900:  '#070b1c',
          800:  '#0c112a',
          700:  '#111838',
          600:  '#1a2248',
        },
        // Legacy aliases kept for compatibility
        gold: {
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
        },
        dark: {
          950: '#03050e',
          900: '#070b1c',
          850: '#0c112a',
          800: '#111838',
        },
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        inter:  ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'glass-gradient':  'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
        'amber-gradient':  'linear-gradient(135deg, #f59e0b 0%, #fcd34d 50%, #f59e0b 100%)',
        'dark-gradient':   'linear-gradient(135deg, #03050e 0%, #0c112a 100%)',
        'hero-gradient':   'linear-gradient(135deg, #03050e 0%, #070b1c 40%, #0c1535 100%)',
        'card-gradient':   'linear-gradient(135deg, rgba(245,158,11,0.06) 0%, rgba(16,185,129,0.02) 100%)',
      },
      boxShadow: {
        'glass':       '0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)',
        'amber':       '0 0 30px rgba(245,158,11,0.3), 0 4px 20px rgba(245,158,11,0.15)',
        'card-hover':  '0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(245,158,11,0.12)',
        'emerald':     '0 0 20px rgba(16,185,129,0.3), 0 4px 15px rgba(16,185,129,0.15)',
        'sky':         '0 0 20px rgba(56,189,248,0.3), 0 4px 15px rgba(56,189,248,0.15)',
      },
      animation: {
        'float':        'float 6s ease-in-out infinite',
        'pulse-slow':   'pulse 4s ease-in-out infinite',
        'glow':         'glow 2s ease-in-out infinite alternate',
        'slide-up':     'slideUp 0.6s ease-out forwards',
        'fade-in':      'fadeIn 0.8s ease-out forwards',
        'shimmer':      'shimmer 2.5s linear infinite',
        'orbit':        'orbit 20s linear infinite',
        'particle':     'particle 8s ease-in-out infinite',
        'scan-line':    'scanLine 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%':   { boxShadow: '0 0 10px rgba(245,158,11,0.3)' },
          '100%': { boxShadow: '0 0 30px rgba(245,158,11,0.7), 0 0 60px rgba(245,158,11,0.3)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        orbit: {
          '0%':   { transform: 'rotate(0deg) translateX(120px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(120px) rotate(-360deg)' },
        },
        particle: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)', opacity: '0.4' },
          '25%':      { transform: 'translateY(-20px) translateX(10px)', opacity: '1' },
          '75%':      { transform: 'translateY(10px) translateX(-10px)', opacity: '0.6' },
        },
        scanLine: {
          '0%, 100%': { transform: 'translateY(-100%)' },
          '50%':      { transform: 'translateY(500%)' },
        },
      },
      backdropBlur: { xs: '2px' },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
        '1200': '1200ms',
      },
    },
  },
  plugins: [],
};
