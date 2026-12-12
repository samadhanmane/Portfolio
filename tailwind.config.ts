import type { Config } from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"General Sans"',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: [
          '"JetBrains Mono Variable"',
          '"JetBrains Mono"',
          'SFMono-Regular',
          'Menlo',
          'monospace',
        ],
      },
      colors: {
        plaster: 'rgb(var(--studio-bg-rgb) / <alpha-value>)',
        canvas: 'rgb(var(--studio-card-rgb) / <alpha-value>)',
        stone: 'rgb(var(--studio-recessed-rgb) / <alpha-value>)',
        ink: {
          primary: 'rgb(var(--studio-ink-rgb) / <alpha-value>)',
          secondary: 'rgb(var(--studio-ink-2-rgb) / <alpha-value>)',
          muted: 'rgb(var(--studio-muted-rgb) / <alpha-value>)',
        },
        klein: {
          DEFAULT: 'rgb(var(--studio-accent-rgb) / <alpha-value>)',
          ink: 'rgb(var(--studio-accent-ink-rgb) / <alpha-value>)',
          soft: 'var(--studio-accent-soft)',
        },
        emerald: {
          ok: 'rgb(var(--studio-ok-rgb) / <alpha-value>)',
          soft: 'var(--studio-ok-soft)',
        },
        rule: {
          DEFAULT: 'var(--studio-border)',
          strong: 'var(--studio-border-strong)',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
