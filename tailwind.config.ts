import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#F7F6F2',
        surface: '#FFFFFF',
        'surface-2': '#F1EFE9',
        ink: {
          DEFAULT: '#12151F',
          2: '#2A2F3D',
        },
        muted: '#4A5163',
        subtle: '#5A6172',
        faint: '#6E7484',
        line: {
          DEFAULT: '#E4E1D8',
          strong: '#D9D5CA',
        },
        accent: {
          DEFAULT: '#2B4EFF',
          hover: '#1A36C9',
          light: 'rgba(43,78,255,0.08)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-heading)', 'var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'purple-glow':
          'radial-gradient(ellipse at 50% 0%, rgba(43,78,255,0.05) 0%, transparent 60%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
