export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 10px 30px rgba(15, 23, 42, 0.08)',
      },
      colors: {
        ink: '#0f172a',
        muted: '#64748b',
        panel: '#ffffff',
        border: '#e2e8f0',
        tint: '#f8fafc',
      },
    },
  },
  plugins: [],
}
