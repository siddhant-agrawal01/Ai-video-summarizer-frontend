/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      /* ── Apple Design System Colors ── */
      colors: {
        primary:          '#0066cc',
        'primary-focus':  '#0071e3',
        'primary-dark':   '#2997ff',
        ink:              '#1d1d1f',
        'ink-muted-80':   '#333333',
        'ink-muted-48':   '#7a7a7a',
        'body-muted':     '#cccccc',
        canvas:           '#ffffff',
        parchment:        '#f5f5f7',
        pearl:            '#fafafc',
        'tile-1':         '#272729',
        'tile-2':         '#2a2a2c',
        'tile-3':         '#252527',
        'surface-black':  '#000000',
        hairline:         '#e0e0e0',
        'divider-soft':   '#f0f0f0',
        'chip-translucent': '#d2d2d7',
      },
      /* ── Apple Typography ── */
      fontFamily: {
        display: ['SF Pro Display', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        body:    ['SF Pro Text', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif:   ['Cormorant Garamond', 'Georgia', 'serif'],
        script:  ['Pinyon Script', 'cursive'],
      },
      fontSize: {
        'hero':       ['56px', { lineHeight: '1.07', letterSpacing: '-0.28px', fontWeight: '600' }],
        'display-lg': ['40px', { lineHeight: '1.10', letterSpacing: '0',       fontWeight: '600' }],
        'display-md': ['34px', { lineHeight: '1.47', letterSpacing: '-0.374px', fontWeight: '600' }],
        'lead':       ['28px', { lineHeight: '1.14', letterSpacing: '0.196px',  fontWeight: '400' }],
        'lead-airy':  ['24px', { lineHeight: '1.5',  letterSpacing: '0',        fontWeight: '300' }],
        'tagline':    ['21px', { lineHeight: '1.19', letterSpacing: '0.231px',  fontWeight: '600' }],
        'body-strong':['17px', { lineHeight: '1.24', letterSpacing: '-0.374px', fontWeight: '600' }],
        'body':       ['17px', { lineHeight: '1.47', letterSpacing: '-0.374px', fontWeight: '400' }],
        'caption':    ['14px', { lineHeight: '1.43', letterSpacing: '-0.224px', fontWeight: '400' }],
        'caption-s':  ['14px', { lineHeight: '1.29', letterSpacing: '-0.224px', fontWeight: '600' }],
        'fine':       ['12px', { lineHeight: '1.0',  letterSpacing: '-0.12px',  fontWeight: '400' }],
        'nav':        ['12px', { lineHeight: '1.0',  letterSpacing: '-0.12px',  fontWeight: '400' }],
      },
      /* ── Apple Spacing ── */
      spacing: {
        'section': '80px',
      },
      /* ── Apple Radius ── */
      borderRadius: {
        'apple-xs':  '5px',
        'apple-sm':  '8px',
        'apple-md':  '11px',
        'apple-lg':  '18px',
        'apple-pill': '9999px',
      },
      /* ── Animations ── */
      keyframes: {
        'fade-up': {
          '0%':   { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0.6' },
        },
      },
      animation: {
        'fade-up':    'fade-up 0.6s ease-out forwards',
        'fade-in':    'fade-in 0.4s ease-out forwards',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
