/** @type {import('tailwindcss').Config} */

// ── Institutional Carbon — "Heritage Gold" palette (Step 1) ─────────────
// Single source of truth for design tokens consumed via Tailwind utilities
// (e.g. bg-carbon, text-ink-secondary, border-line, text-accent).
// These hex values are mirrored as CSS custom properties in src/styles.css
// for the raw-CSS layer (.cidg-* rules) — keep the two in sync.
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Navy surfaces
        carbon: {
          DEFAULT: '#071225', // page background
          panel:   '#0F1D34', // cards / panels
          raised:  '#182A46', // raised / hover surfaces
        },
        // Ink (text)
        ink: {
          DEFAULT:   '#F7F9FC', // primary
          secondary: '#A9B9CE', // secondary
          muted:     '#7486A0', // muted / captions
        },
        // Hairline borders
        line: 'rgba(255,255,255,0.09)',
        // Platinum (quiet label accent — token defined for future use)
        platinum: '#DCE5F1',
        // Sapphire on light surfaces; bright blue on dark surfaces
        accent: {
          DEFAULT: '#1555D6',
          strong:  '#1146B0',
          purple: {
            DEFAULT: '#20B8FF',
            strong:  '#1555D6',
          },
        },
      },
      fontFamily: {
        // Inter becomes the default UI/body face; Source Serif 4 for display.
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        serif: ['"Source Serif 4"', 'ui-serif', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      // Major-third (1.250) display scale for headings — additive, does not
      // override Tailwind's default text-* sizes used inline across pages.
      fontSize: {
        'display-md':  ['1.563rem', { lineHeight: '1.2',  letterSpacing: '-0.005em' }], // ~25px
        'display-lg':  ['1.953rem', { lineHeight: '1.15', letterSpacing: '-0.01em'  }], // ~31px
        'display-xl':  ['2.441rem', { lineHeight: '1.1',  letterSpacing: '-0.015em' }], // ~39px
        'display-2xl': ['3.052rem', { lineHeight: '1.08', letterSpacing: '-0.02em'  }], // ~49px
        'display-3xl': ['3.815rem', { lineHeight: '1.04', letterSpacing: '-0.02em'  }], // ~61px
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
