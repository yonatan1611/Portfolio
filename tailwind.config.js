module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-primary': '#0ef',
        'dark-bg': '#0f172a',
        white: '#ffffff', // Explicitly define white
        black: '#000000', // Explicitly define black
      },
      animation: {
        'gradient-x': 'gradientX 6s ease infinite'
      }
    },
  },
  darkMode: 'class',
  plugins: [],
}