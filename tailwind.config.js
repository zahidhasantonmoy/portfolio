/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: 'var(--bg-surface)',
        'surface-soft': 'var(--bg-surface-soft)',
        'surface-hover': 'var(--bg-surface-hover)',
        tint: 'var(--bg-tint)',
        primary: 'var(--accent-primary)',
        'primary-hover': 'var(--accent-primary-hover)',
        secondary: 'var(--accent-secondary)',
        success: 'var(--success)',
        border: 'var(--border)',
        'border-strong': 'var(--border-strong)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-muted': 'var(--text-muted)',
        ocean: {
          abyss: '#03045E',
          cobalt: '#0077B6',
          cerulean: '#00B4D8',
          mist: '#90E0EF',
          ice: '#CAF0F8',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Outfit', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Instrument Serif', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      animation: {
        blob: 'blob 9s infinite',
        'glow-pulse': 'glow-pulse 2.4s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.2s linear infinite',
      },
      keyframes: {
        blob: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '33%': { transform: 'translate(24px, -36px) scale(1.06)' },
          '66%': { transform: 'translate(-18px, 18px) scale(0.94)' },
          '100%': { transform: 'translate(0px, 0px) scale(1)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'editorial-sm': '0 1px 2px rgba(17, 24, 39, 0.04), 0 4px 12px -4px rgba(17, 24, 39, 0.06)',
        'editorial-md': '0 4px 16px -4px rgba(17, 24, 39, 0.08), 0 12px 32px -12px rgba(17, 24, 39, 0.10)',
        'editorial-lg': '0 16px 48px -16px rgba(17, 24, 39, 0.16)',
        'ocean-sm': '0 2px 10px -2px rgba(17, 24, 39, 0.06)',
        'ocean-md': '0 12px 30px -10px rgba(17, 24, 39, 0.11)',
        'ocean-lg': '0 24px 56px -18px rgba(17, 24, 39, 0.16)',
        'glow-sm': '0 0 18px var(--glow-primary)',
        'glow-md': '0 0 34px var(--glow-primary)',
        'glow-accent': '0 0 24px var(--glow-secondary)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};
