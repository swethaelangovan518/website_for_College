/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette inspired directly by ADHI ECE Conference 2024 (#090446, #071e3d, #210352, #ffa600, #fd6b31, #e6f8f9)
        brand: {
          midnight: '#090446',
          deep: '#05022A',
          royal: '#071E3D',
          indigo: '#210352',
          navy: '#0B046F',
          saffron: '#FFA600',
          coral: '#FD6B31',
          gold: '#FFD000',
          rose: '#F08080',
          ice: '#E6F8F9',
          mist: '#F3FAFB',
          cyan: '#22C7D6',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        secondary: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'editorial': '0 14px 38px -12px rgba(9, 4, 70, 0.22)',
        'speaker': '0 16px 40px -14px rgba(7, 30, 61, 0.28)',
        'nav-glow': '0 4px 28px rgba(9, 4, 70, 0.35)',
        'coral-glow': '0 10px 28px -6px rgba(253, 107, 49, 0.55)',
      },
    },
  },
  plugins: [],
};
