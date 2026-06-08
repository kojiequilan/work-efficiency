import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        beige: {
          50: '#faf8f5',
          100: '#f5f0e8',
          200: '#ede3d0',
          300: '#ddd0b8',
          400: '#c9b898',
          500: '#b5a07a',
          600: '#9d8560',
          700: '#836c4d',
          800: '#6b5840',
          900: '#574836',
        },
      },
    },
  },
  plugins: [],
}
export default config
