/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        iceland: ['var(--font-iceland)', 'Iceland', 'sans-serif'],
      },
      colors: {
        whatsapp: {
          DEFAULT: '#25D366',
          hover: '#20ba5a',
        },
      },
    },
  },
  plugins: [],
};
