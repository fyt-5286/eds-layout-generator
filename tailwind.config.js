module.exports = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}'
  ],
  theme: {
    extend: {
      colors: {
        offwhite: '#faf5ef',
        eGray: {
          900: '#0b0b0b',
          700: '#333333',
          500: '#6b6b6b'
        }
      }
    }
  },
  plugins: []
};
