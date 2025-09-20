/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FEF7F0',
          100: '#FDEEE1',
          200: '#FADDC3',
          300: '#F7CCA5',
          400: '#F4BB87',
          500: '#F1AA69',
          600: '#EE994B',
          700: '#EB882D',
          800: '#E8770F',
          900: '#C65F0C',
        },
        pink: {
          50: '#FDF2F8',
          100: '#FCE7F3',
          200: '#F8BBD9',
          300: '#F472B6',
          400: '#EC4899',
          500: '#DB2777',
          600: '#BE185D',
          700: '#9D174D',
          800: '#831843',
          900: '#701A75',
        },
        brown: {
          50: '#FAF7F4',
          100: '#F5EFE9',
          200: '#EBDED3',
          300: '#E1CDBD',
          400: '#D7BCA7',
          500: '#CDAB91',
          600: '#8B4513',
          700: '#7A3D10',
          800: '#69350E',
          900: '#582D0B',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      boxShadow: {
        'soft': '0 4px 20px rgba(0, 0, 0, 0.05)',
        'medium': '0 8px 30px rgba(0, 0, 0, 0.1)',
        'strong': '0 15px 40px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
};