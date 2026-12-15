import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Surface tokens
        surface: '#ffffff',
        'surface-dim': '#e8eeeb',
        'surface-bright': '#ffffff',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f5f7f6',
        'surface-container': '#eef2f0',
        'surface-container-high': '#e7ece9',
        'surface-container-highest': '#dfe6e2',
        'surface-variant': '#e7ece9',
        'on-surface': '#172724',
        'on-surface-variant': '#52625b',
        'inverse-surface': '#26332e',
        'inverse-on-surface': '#f1f5f2',
        outline: '#65746d',
        'outline-variant': '#d9e2dd',
        'surface-tint': '#176b5d',

        // Primary
        primary: '#176b5d',
        'on-primary': '#ffffff',
        'primary-container': '#105448',
        'on-primary-container': '#f4fffc',
        'inverse-primary': '#a8d4c4',
        'primary-fixed': '#e9f3ef',
        'primary-fixed-dim': '#c9ded5',
        'on-primary-fixed': '#17392f',
        'on-primary-fixed-variant': '#315b4e',

        // Secondary
        secondary: '#66736f',
        'on-secondary': '#ffffff',
        'secondary-container': '#e7ece9',
        'on-secondary-container': '#52625b',
        'secondary-fixed': '#edf1ef',
        'secondary-fixed-dim': '#d9e2dd',
        'on-secondary-fixed': '#26332e',
        'on-secondary-fixed-variant': '#52625b',

        // Tertiary (Amber)
        tertiary: '#78643c',
        'on-tertiary': '#ffffff',
        'tertiary-container': '#968254',
        'on-tertiary-container': '#fffbff',
        'tertiary-fixed': '#f1ecdE',
        'tertiary-fixed-dim': '#ded4b9',
        'on-tertiary-fixed': '#342d1c',
        'on-tertiary-fixed-variant': '#5f5030',

        // Error
        error: '#ba1a1a',
        'on-error': '#ffffff',
        'error-container': '#ffdad6',
        'on-error-container': '#93000a',

        // Background
        background: '#ffffff',
        'on-background': '#172724',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'display-md': ['40px', { lineHeight: '1.15', letterSpacing: '-0.02em', fontWeight: '700' }],
        'headline-lg': ['32px', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '700' }],
        'headline-lg-mobile': ['28px', { lineHeight: '1.2', fontWeight: '700' }],
        'headline-md': ['24px', { lineHeight: '1.3', fontWeight: '600' }],
        'headline-sm': ['20px', { lineHeight: '1.3', fontWeight: '600' }],
        'body-lg': ['18px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '1.5', fontWeight: '400' }],
        'label-md': ['14px', { lineHeight: '1.2', letterSpacing: '0.05em', fontWeight: '600' }],
        'label-sm': ['12px', { lineHeight: '1.2', fontWeight: '500' }],
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        '2xl': '48px',
        '3xl': '64px',
        '4xl': '96px',
        gutter: '24px',
      },
      maxWidth: {
        'container': '1440px',
      },
      borderRadius: {
        sm: '0.25rem',
        DEFAULT: '0.5rem',
        md: '0.75rem',
        lg: '1rem',
        xl: '1.5rem',
        '2xl': '2rem',
        '3xl': '2.5rem',
      },
      boxShadow: {
        'elevation-1': '0px 1px 2px rgba(11, 28, 48, 0.04)',
        'elevation-2': '0px 4px 12px rgba(31, 41, 55, 0.05)',
        'elevation-3': '0px 12px 32px rgba(31, 41, 55, 0.12)',
        'glow-primary': '0px 8px 32px rgba(0, 104, 95, 0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
