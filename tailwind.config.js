/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        accent: '#00d4ff',
        cyanDeep: '#007a9c',
        ink: '#050507',
        panel: '#101114',
        surface: '#17191f',
        line: '#2b3038',
        soft: '#a8b3c7',
        jade: '#28f0a0',
        ember: '#ffb86b',
      },
      boxShadow: {
        glow: '0 0 40px rgba(0, 212, 255, 0.22)',
        'glow-strong': '0 0 70px rgba(0, 212, 255, 0.32)',
        'inner-glow': 'inset 0 1px 0 rgba(255,255,255,0.12), inset 0 0 38px rgba(0,212,255,0.08)',
        panel: '0 24px 80px rgba(0, 0, 0, 0.38)',
      },
      backgroundImage: {
        'cinematic-grid':
          'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
        'scanline':
          'linear-gradient(180deg, transparent, rgba(0,212,255,0.16), transparent)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        aurora: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'grid-drift': {
          from: { backgroundPosition: '0 0, 0 0' },
          to: { backgroundPosition: '72px 72px, 72px 72px' },
        },
        float: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -14px, 0)' },
        },
        shimmer: {
          from: { transform: 'translateX(-120%) skewX(-18deg)' },
          to: { transform: 'translateX(140%) skewX(-18deg)' },
        },
      },
      animation: {
        aurora: 'aurora 18s ease-in-out infinite',
        'grid-drift': 'grid-drift 26s linear infinite',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 1.2s ease forwards',
      },
    },
  },
  plugins: [],
};
