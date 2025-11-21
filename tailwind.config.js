/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#1b2b4a',
        driftwood: '#f7f3ee',
        foam: '#f5f7fb',
        cloud: '#eef2fb',
        sunrise: {
          DEFAULT: '#ff8c42',
          light: '#ffd1a6',
        },
        ocean: '#4e6bff',
        slate: '#6e7585',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 25px 45px rgba(15, 23, 42, 0.12)',
        glow: '0 15px 35px rgba(255, 140, 66, 0.3)',
      },
      borderRadius: {
        pill: '1.25rem',
      },
      backgroundImage: {
        'hero-gradient':
          'radial-gradient(circle at 10% 20%, rgba(255,255,255,0.8), transparent 45%), radial-gradient(circle at 80% 0%, rgba(255,140,66,0.15), transparent 35%), linear-gradient(145deg, #fefbff, #eef4ff)',
        'sunrise-gradient':
          'linear-gradient(120deg, rgba(255,140,66,0.15), rgba(78,107,255,0.15))',
      },
    },
  },
  plugins: [],
}

