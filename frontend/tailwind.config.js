/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        maroon: {
          DEFAULT: '#681C2D',
          dark: '#42121F',
          deep: '#300D16',
          light: '#83283B',
        },
        gold: {
          DEFAULT: '#C5A15B',
          antique: '#B38B42',
          champagne: '#DCC38A',
          light: '#F5E6C8',
          shimmer: '#E8CA83',
        },
        ivory: {
          DEFAULT: '#FFF9EF',
          cream: '#F4EBDD',
          soft: '#FCF7F0',
        },
        vermilion: '#B63B2E',
        saffron: '#E07A28',
        turmeric: '#E8A317',
        brown: {
          DEFAULT: '#39271F',
          dark: '#241712',
        }
      },
      fontFamily: {
        cinzel: ['"Cinzel"', '"Noto Serif Devanagari"', 'serif'],
        cormorant: ['"Cormorant Garamond"', '"Noto Serif Devanagari"', 'serif'],
        playfair: ['"Playfair Display"', '"Noto Serif Devanagari"', 'serif'],
        poppins: ['"Poppins"', '"Noto Sans Devanagari"', 'sans-serif'],
        greatvibes: ['"Great Vibes"', '"Yatra One"', 'cursive'],
        devanagari: ['"Noto Serif Devanagari"', '"Rozha One"', 'serif'],
        sanskrit: ['"Yatra One"', '"Noto Serif Devanagari"', '"Cinzel"', 'serif'],
      },
      boxShadow: {
        'royal': '0 10px 30px -5px rgba(104, 28, 45, 0.3)',
        'gold-glow': '0 0 25px rgba(197, 161, 91, 0.45)',
        'gold-subtle': '0 4px 20px rgba(197, 161, 91, 0.2)',
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
        'float': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.04)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
