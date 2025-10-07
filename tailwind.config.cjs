module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#7c3aed',
        accent: '#06b6d4',
        neon: '#ff3bd6'
      },
      boxShadow: {
        'neon-lg': '0 10px 30px rgba(124,58,237,0.25), inset 0 1px 0 rgba(255,255,255,0.02)'
      }
    }
  },
  plugins: [],
}
