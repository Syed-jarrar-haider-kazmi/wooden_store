import daisyui from 'daisyui';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        woodstore: {
          primary: '#2f6f5e',
          'primary-content': '#ffffff',
          secondary: '#8a5a44',
          'secondary-content': '#ffffff',
          accent: '#d39c45',
          'accent-content': '#1f2933',
          neutral: '#263238',
          'neutral-content': '#f8fafc',
          'base-100': '#ffffff',
          'base-200': '#f5f7f7',
          'base-300': '#e5e7eb',
          'base-content': '#1f2933',
          info: '#2563eb',
          success: '#15803d',
          warning: '#b7791f',
          error: '#b91c1c',
        },
      },
      'light',
    ],
  },
};

