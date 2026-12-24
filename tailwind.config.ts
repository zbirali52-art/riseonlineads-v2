import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx,html}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        rise: {
          orange: '#FF6B35',
          'orange-glow': 'rgba(255,107,53,0.35)',
          'orange-dark': '#E85A28',
          'orange-soft': 'rgba(255,107,53,0.15)',
          dark: '#0A0F1A',
          'dark-soft': 'rgba(10,15,26,0.8)',
          surface: '#0D1117',
          'surface-elevated': '#1A2238',
          'surface-subtle': '#161B22',
          border: '#30363D',
          'border-subtle': '#484F58',
          text: {
            main: '#F0F3F8',
            muted: '#808694',
            dim: '#525660',
          },
          success: '#00E676',
          'success-soft': 'rgba(0,230,118,0.15)',
          warning: '#F59E0B',
          danger: '#FF1744',
          info: '#3B82F6',
        },
        premium: {
          gold: '#D4AF37',
          'gold-soft': 'rgba(212,175,55,0.2)',
          charcoal: '#2D3138',
          'charcoal-soft': 'rgba(45,49,56,0.5)',
        },
      },
      fontFamily: {
        sans: ['Inter Variable', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono Variable', 'JetBrains Mono', 'monospace'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        'plus-sans': ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
      },
      fontSize: {
        'fluid-xs': 'clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem)',
        'fluid-sm': 'clamp(0.875rem, 0.8rem + 0.35vw, 1rem)',
        'fluid-base': 'clamp(1rem, 0.9rem + 0.5vw, 1.125rem)',
        'fluid-lg': 'clamp(1.125rem, 1rem + 0.6vw, 1.25rem)',
        'fluid-xl': 'clamp(1.5rem, 1.2rem + 1.5vw, 2rem)',
        'fluid-2xl': 'clamp(2rem, 1.5rem + 2.5vw, 3rem)',
        'fluid-3xl': 'clamp(2.5rem, 1.8rem + 3.5vw, 4rem)',
        'fluid-4xl': 'clamp(3.5rem, 2.5rem + 5vw, 6rem)',
        'fluid-5xl': 'clamp(4.5rem, 3.5rem + 4vw, 8rem)',
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '40': '10rem',
      },
      backgroundImage: {
        'mesh-gradient': 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(255,107,53,0.12), transparent), radial-gradient(ellipse 60% 40% at 80% 100%, rgba(0,230,118,0.08), transparent)',
        'grid-pattern': 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
        'wave-top': 'path("M0,50 C30,0 60,100 90,50 C120,0 150,100 180,50 C210,0 240,100 270,50 C300,0 330,100 360,50 Z")',
        'wave-bottom': 'path("M0,50 C30,100 60,0 90,50 C120,100 150,0 180,50 C210,100 240,0 270,50 C300,100 330,0 360,50 Z")',
      },
      boxShadow: {
        'glow-orange': '0 0 40px rgba(255,107,53,0.35), 0 8px 32px rgba(0,0,0,0.45)',
        'glow-green': '0 0 40px rgba(0,230,118,0.35), 0 8px 32px rgba(0,0,0,0.45)',
        'glow-blue': '0 0 40px rgba(59,130,246,0.35), 0 8px 32px rgba(0,0,0,0.45)',
        'glass': 'inset 0 1px 0 rgba(255,255,255,0.05), 0 12px 40px rgba(0,0,0,0.5)',
        'glass-elevated': '0 25px 50px -10px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.03)',
        'inset-light': 'inset 0 1px 0 rgba(255,255,255,0.05)',
        'premium': '0 0 0 1px rgba(255,255,255,0.05), 0 30px 60px -15px rgba(0,0,0,0.4)',
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        lg: 'var(--radius-lg, 0.5rem)',
      },
      transitionDuration: {
        '400': '400ms',
        '600': '600ms',
        '800': '800ms',
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'expo-out': 'cubic-bezier(0.19, 1, 0.22, 1)',
        'bounce': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'elastic': 'cubic-bezier(0.68, -0.55, 0.27, 1.55)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.4s ease-out forwards',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'count-up': 'countUp 1.5s ease-out forwards',
        'marquee': 'marquee 25s linear infinite',
        'blob': 'blob 7s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,107,53,0.25)' },
          '50%': { boxShadow: '0 0 50px rgba(255,107,53,0.45), 0 0 80px rgba(255,107,53,0.25)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        countUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0,0) scale(1)' },
          '33%': { transform: 'translate(30px, -30px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;