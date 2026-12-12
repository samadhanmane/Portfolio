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
        plaster: 'var(--studio-bg)',
        canvas: 'var(--studio-card)',
        stone: 'var(--studio-recessed)',
        ink: {
          primary: 'var(--studio-ink)',
          secondary: 'var(--studio-ink-2)',
          muted: 'var(--studio-muted)',
        },
        klein: {
          DEFAULT: 'var(--studio-accent)',
          ink: 'var(--studio-accent-ink)',
          soft: 'var(--studio-accent-soft)',
        },
        emerald: {
          ok: 'var(--studio-ok)',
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
