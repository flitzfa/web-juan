// Reemplaza al CDN de Tailwind en index.html. Regenerar tras cambiar clases (ver tailwind/README.md).
module.exports = {
  content: ['./index.html', './script.js'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif']
      },
      colors: {
        stage: '#0d1014',
        'stage-elevated': '#151921',
        gallery: '#f4f4f0',
        'gallery-surface': '#ebebe5',
        ink: '#0d1014',
        'ink-muted': '#4b525c',
        paper: '#f4f4f0',
        'paper-muted': '#a6aeb8',
        brass: '#d49b38',
        'brass-hover': '#e4b156',
        crimson: '#9e2a3b'
      }
    }
  }
};
