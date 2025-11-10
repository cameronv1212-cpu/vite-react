module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        coreNavy: '#0B2545',
        coreCoral: '#FF6B6B',
        coreTurq: '#48CFCB',
        coreBg: '#FFF9F6'
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif']
      }
    }
  },
  plugins: []
}
