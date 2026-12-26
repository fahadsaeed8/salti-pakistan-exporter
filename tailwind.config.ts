import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        salt: {
          cream: '#FBF4F1',
          blush: '#F6D5D8',
          petal: '#E8A8B0',
          rose: '#C45C6C',
          wine: '#6B2A38',
          ink: '#3A1C24',
          deep: '#241016',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        salt: '0 18px 50px rgba(58, 28, 36, 0.12)',
      },
    },
  },
  plugins: [],
}

export default config
