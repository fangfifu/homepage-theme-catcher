/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          background: 'rgb(8, 9, 10)',
          foreground: 'rgb(247, 248, 248)',
          muted: 'rgb(138, 143, 152)',
          accent: 'rgb(208, 214, 224)',
        },
        surface: {
          default: 'rgb(8, 9, 10)',
          elevated: 'rgb(20, 21, 22)',
          card: 'rgb(15, 16, 17)',
          overlay: 'rgba(10, 10, 10, 0.8)',
        },
        text: {
          primary: 'rgb(247, 248, 248)',
          secondary: 'rgb(138, 143, 152)',
          tertiary: 'rgb(98, 102, 109)',
          white: 'rgb(255, 255, 255)',
        },
        semantic: {
          success: '#10B981',
          warning: '#F59E0B',
          error: '#EF4444',
          info: '#3B82F6',
        },
      },
      fontFamily: {
        inter: [
          'Inter Variable',
          'SF Pro Display',
          '-apple-system',
          'system-ui',
          'Segoe UI',
          'Roboto',
          'Oxygen',
          'Ubuntu',
          'Cantarell',
          'Open Sans',
          'Helvetica Neue',
          'sans-serif',
        ],
      },
      fontSize: {
        'heading-1': ['64px', { lineHeight: '67.84px', fontWeight: '510' }],
        'heading-2': ['56px', { lineHeight: '61.6px', fontWeight: '538' }],
        'heading-3': ['21px', { lineHeight: '28px', fontWeight: '510' }],
        'heading-4': ['14px', { lineHeight: '24px', fontWeight: '510' }],
        body: ['16px', { lineHeight: '24px', fontWeight: '400' }],
      },
      borderRadius: {
        'button-primary': '30px',
        'button-secondary': '8px',
      },
      backdropBlur: {
        'linear': '20px',
      },
    },
  },
  plugins: [],
}