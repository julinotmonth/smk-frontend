export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        body:    ['Plus Jakarta Sans', 'sans-serif'],
      },
      colors: {
        primary: { DEFAULT: '#3B82F6', dark: '#1D4ED8', light: '#93C5FD' },
        navy:    { DEFAULT: '#0F172A', 600: '#1E293B' },
        hadir:   '#22C55E',
        izin:    '#3B82F6',
        sakit:   '#F59E0B',
        alpha:   '#EF4444',
      },
      borderRadius: {
        xl: '16px', '2xl': '20px'
      },
      boxShadow: {
        card: '0 2px 8px rgba(15,23,42,.06)',
        md:   '0 4px 12px rgba(0,0,0,.08)',
      }
    }
  },
  plugins: []
}
