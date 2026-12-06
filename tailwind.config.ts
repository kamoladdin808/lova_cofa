import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './hooks/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        espresso: '#1A0F0A',
        crema: '#F3E6D3',
        caramel: '#D98E32',
        berry: '#E4572E',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        script: ['var(--font-script)', 'cursive'],
      },
      transitionTimingFunction: {
        pour: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      boxShadow: {
        crema: '0 24px 60px -15px rgba(10, 5, 3, 0.85)',
        caramel: '0 20px 50px -12px rgba(217, 142, 50, 0.25)',
      },
    },
  },
  plugins: [],
};

export default config;

