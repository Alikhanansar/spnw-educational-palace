import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'spnw-navy': '#061D35',
        'spnw-dark-blue': '#082746',
        'spnw-gold': '#F5B83D',
        'spnw-gold-warm': '#FFC957',
        'spnw-gold-soft': '#FFD478',
        'spnw-gold-dark': '#D49B28',
        'spnw-light-bg': '#F5F8FC',
        'spnw-muted': '#647B98',
      },
      fontFamily: {
        sans: ['Arial', 'Helvetica', 'sans-serif'],
        serif: ['Arial', 'Helvetica', 'sans-serif'],
        heading: ['var(--font-playfair)', 'Arial', 'Helvetica', 'sans-serif'],
        body: ['Arial', 'Helvetica', 'sans-serif'],
        mono: ['Arial', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
