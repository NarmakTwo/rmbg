import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Nunito Sans"', '"Poppins"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Poppins"', '"Nunito Sans"', 'system-ui', 'sans-serif'],
      },
      colors: {
        rbg: {
          blue: '#0d6efd',
          blueHover: '#0b5ed7',
          blueLight: '#e7f1ff',
          yellow: '#ffc107',
          yellowLight: '#fff3cd',
          dark: '#2b3240',
          slate: '#545f71',
          muted: '#8692a6',
          surface: '#f5f6f8',
          border: '#e2e6ec',
        },
      },
      boxShadow: {
        'rbg-card': '0 16px 40px -8px rgba(43, 50, 64, 0.12), 0 4px 12px -2px rgba(43, 50, 64, 0.06)',
        'rbg-float': '0 8px 24px -4px rgba(43, 50, 64, 0.14)',
        'rbg-btn': '0 4px 14px 0 rgba(13, 110, 253, 0.32)',
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        removebg: {
          primary: '#0d6efd',
          'primary-content': '#ffffff',
          secondary: '#2b3240',
          'secondary-content': '#ffffff',
          accent: '#ffc107',
          'accent-content': '#2b3240',
          neutral: '#2b3240',
          'neutral-content': '#ffffff',
          'base-100': '#ffffff',
          'base-200': '#f5f6f8',
          'base-300': '#e2e6ec',
          'base-content': '#2b3240',
          info: '#0d6efd',
          success: '#198754',
          warning: '#ffc107',
          error: '#dc3545',
        },
      },
    ],
    darkTheme: 'removebg',
    logs: false,
  },
};
