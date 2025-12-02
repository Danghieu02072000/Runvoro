/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './layout/**/*.liquid',
    './sections/**/*.liquid',
    './snippets/**/*.liquid',
    './templates/**/*.liquid',
    './blocks/**/*.liquid',
    './assets/**/*.js'
  ],
  theme: {
    screens: {
      xs: '376px',
      sm: '640px',
      md: '768px',
      'md-max': { max: '767px' },
      lg: '1024px',
      'lg-max': { max: '1023px' },
      xl: '1200px',
      'xl-max': { max: '1199px' },
      '2xl': '1440px',
      '3xl': '1536px'
    },
    fontFamily: {
      sans: 'Helvetica Neue LT Pro, sans-serif',
    },
    fontSize: {
      '5xl': ['48px', { lineHeight: '54px', letterSpacing: '2.4px' }],
      '4xl': ['36px', { lineHeight: '42px', letterSpacing: '1.8px' }],
      '3xl': ['30px', { lineHeight: '36px', letterSpacing: '1.5px' }],
      '2xl': ['24px', { lineHeight: '32px', letterSpacing: '1.2px' }],
      xl: ['20px', { lineHeight: '28px', letterSpacing: '1px' }],
      lg: ['18px', { lineHeight: '24px', letterSpacing: '0.9px' }],
      base: ['16px', { lineHeight: '20px' }],
      sm: ['14px', { lineHeight: '20px' }],
      xs: ['12px', { lineHeight: '16px', letterSpacing: '0.6px' }],
      xxs: ['10px', { lineHeight: '14px', letterSpacing: '0.5px' }],
      button: ['12px', { lineHeight: '14px', letterSpacing: '0.6px' }],
      link: ['14px', { lineHeight: '22px' }],
      'link-xs': ['12px', { lineHeight: '22px' }]
    },
        container: {
      center: true,
      padding: {
        DEFAULT: '16px',
        md: '24px',
        xl: '32px'
      }
    },
    extend: {
      colors: {
        default: '#0C2A00',
        primary: {
          900: '#181818',
          800: '#222222',
          700: '#818181',
          500: '#545454',
          300: '#D6C094',
          100: '#ECE6DC'
        },
        secondary: {
          DEFAULT: '#0C2A00',
          900: '#0C4A6E',
          700: '#50504F',
          500: '#ae946d',
          300: '#7DD3FC',
          100: '#F9F9F9'
        },
        white: {
          DEFAULT: '#FFFFFF',
          overlay: 'rgba(255, 255, 255, 0.3)'
        },
        dark: {
          overlay: 'rgba(0, 0, 0, 0.24)'
        },
        warning: {
          900: '#78350F',
          700: '#A16207',
          500: '#EAB308',
          300: '#FDE047',
          100: '#FEF9C3'
        },
        error: {
          900: '#960707',
          700: '#C81111',
          500: '#EA2121',
          300: '#FCA5A5',
          100: '#FEE2E2'
        },
        information: {
          900: '#0D2876',
          700: '#1847CC',
          500: '#3275E3',
          300: '#93C5FD',
          100: '#DBEAFE'
        },
        success: {
          900: '#09672E',
          700: '#0B8036',
          500: '#32A45C',
          300: '#66C388',
          100: '#D4F1DE'
        },
        link: {
          DEFAULT: '#50504F',
          hover: '#B19151'
        },
        tooltip: {
          DEFAULT: '#333333'
        },
        neutral: {
          100: '#F9F9F9',
          200: '#F2F3F0',
          300: '#DAD5CA',
          400: '#ADADAD',
          500: '#888888',
          600: '#666666',
          700: '#50504F',
          800: '#333333',
          900: '#111111'
        },
        accent: {
          100: '#F3F0EA',
          200: '#DEDFDD',
          300: '#A4813B'
        }
      },
      letterSpacing: {
        wide: '0.45px',
        wider: '0.6px',
        widest: '0.75px',
        extreme: '0.8px',
        ultra: '4.8px'
      },
      backgroundImage: {
        skeleton: 'linear-gradient(270deg,#F9FAFB 18.75%,#E5E7EB 179.69%)',
        'dark-75': 'linear-gradient(180deg, rgba(0, 0, 0, 0.00) 75%, rgba(0, 0, 0, 0.40) 100%)',
        'dark-75-2': 'linear-gradient(180deg, rgba(0, 0, 0, 0.00) 75%, rgba(0, 0, 0, 0.30) 100%)',
        'dark-50': 'linear-gradient(180deg, rgba(255, 255, 255, 0.50) 0%, rgba(0, 0, 0, 0.50) 100%)',
        'dark-40': 'linear-gradient(180deg, rgba(0, 0, 0, 0.40) 0%, rgba(0, 0, 0, 0.00) 25%)',
        'dark-30': 'linear-gradient(0deg, rgba(0, 0, 0, 0.30) 0%, rgba(0, 0, 0, 0.30) 100%)',
        'dark-24': 'linear-gradient(0deg, rgba(0, 0, 0, 0.24) 0%, rgba(0, 0, 0, 0.24) 100%)',
        'linear-50': 'linear-gradient(270deg, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.2) 100%)',
        overlay: 'linear-gradient(180deg, rgba(0, 0, 0, 0.00) 75%, rgba(0, 0, 0, 0.30) 100%)'
      },
      borderColor: {
        default: '#FFFFFF',
        focus: '#B19151',
        error: '#EA2121'
      },
      boxShadow: {
        DEFAULT: '0px 4px 8px 0px rgba(0, 0, 0, 0.10)',
        none: '0'
      },
      maxWidth: {
        md: '704px',
        lg: '925px',
        xl: '1290px'
      },
      size: {
        4.5: '1.125rem' /* 18px */
      },
      zIndex: {
        1: '1',
        2: '2',
        3: '3',
        4: '4',
        5: '5',
        6: '6',
        7: '7',
        8: '8',
        9: '9'
      },
      transitionDuration: {
        DEFAULT: '500ms'
      },
      keyframes: {
        scroll: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-100%)' }
        },
        fadeIn: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 }
        }
      },
      animation: {
        scroll: 'scroll 100s linear infinite',
        fade: 'fade 500ms',
        'fade-in': 'fadeIn 200ms'
      },
      aspectRatio: {
        4: '4 / 1',
        2: '2 / 1',
        3: '3 / 1 ',
        '4/3': '4 / 3',
        '4/5': '4 / 5',
        '2/3': '2 / 3',
        '3/4': '3 / 4',
        '3/2': '3 / 2',
        '1/2': '1 / 2',
        '1/3': '1 / 3'
      }
    }
  },
  plugins: [],
  corePlugins: {
    preflight: false, // Tắt Tailwind preflight để tránh conflict với base.css
  },
}
