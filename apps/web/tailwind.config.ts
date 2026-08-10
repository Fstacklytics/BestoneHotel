import type { Config } from 'tailwindcss';

const config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', '../../packages/ui/src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: 'rgb(var(--color-surface) / <alpha-value>)',
        'surface-elevated': 'rgb(var(--color-surface-elevated) / <alpha-value>)',
        'surface-subtle': 'rgb(var(--color-surface-subtle) / <alpha-value>)',
        'text-primary': 'rgb(var(--color-text-primary) / <alpha-value>)',
        'text-secondary': 'rgb(var(--color-text-secondary) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
        'accent-readable': 'rgb(var(--color-accent-readable) / <alpha-value>)',
        'accent-soft': 'rgb(var(--color-accent-soft) / <alpha-value>)',
        'accent-deep': 'rgb(var(--color-accent-deep) / <alpha-value>)',
        'border-subtle': 'rgb(var(--color-border-subtle) / <alpha-value>)',
        'border-accent': 'rgb(var(--color-border-accent) / <alpha-value>)',
        success: 'rgb(var(--color-success) / <alpha-value>)',
        warning: 'rgb(var(--color-warning) / <alpha-value>)',
        error: 'rgb(var(--color-error) / <alpha-value>)'
      },

      fontSize: {
        'editorial-hero': [
          'clamp(4rem, 9vw, 8.8rem)',
          { lineHeight: '0.9', letterSpacing: '-0.045em', fontWeight: '300' }
        ],
        'editorial-title': [
          'clamp(2.8rem, 5vw, 5rem)',
          { lineHeight: '1', letterSpacing: '-0.035em', fontWeight: '300' }
        ],
        'editorial-section': [
          'clamp(2.25rem, 4vw, 4rem)',
          { lineHeight: '1.04', letterSpacing: '-0.03em', fontWeight: '300' }
        ],
        'body-editorial': [
          '1.0625rem',
          { lineHeight: '1.75', letterSpacing: '0', fontWeight: '400' }
        ],
        'caption-luxury': [
          '0.875rem',
          { lineHeight: '1.55', letterSpacing: '0.02em', fontWeight: '400' }
        ],
        eyebrow: [
          '0.72rem',
          { lineHeight: '1.4', letterSpacing: '0.2em', fontWeight: '600' }
        ],
        cta: [
          '0.72rem',
          { lineHeight: '1', letterSpacing: '0.13em', fontWeight: '600' }
        ]
      },
      fontFamily: {
        display: ['var(--font-display)', 'serif'],
        body: ['var(--font-body)', 'serif'],
        accent: ['var(--font-accent)', 'sans-serif']
      },
      transitionTimingFunction: {
        'luxury-enter': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'luxury-exit': 'cubic-bezier(0.7, 0, 0.84, 0)',
        'luxury-shift': 'cubic-bezier(0.22, 0.61, 0.36, 1)',
        'luxury-precise': 'cubic-bezier(0.33, 1, 0.68, 1)'
      }
    }
  },
  plugins: []
} satisfies Config;

export default config;
