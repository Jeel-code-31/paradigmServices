import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'paradigm-bg': '#f2f2f2',
        'paradigm-green': '#009933',
      },
      fontFamily: {
        sans: ['Arial', 'Helvetica', 'sans-serif'],
        afaca: ['Arial', 'Helvetica', 'sans-serif'],
        black: ['Arial', 'Helvetica', 'sans-serif'],
        numbers: ['Arial', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
