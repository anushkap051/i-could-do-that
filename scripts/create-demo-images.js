const fs = require('fs');
const path = require('path');

// Create simple SVG placeholders for the demo
const createArtworkSVG = (title, artist, colors) => {
  return `<svg width="300" height="300" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="300" fill="${colors.background}"/>
    <text x="150" y="120" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="${colors.text}">${title}</text>
    <text x="150" y="150" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" fill="${colors.text}">by ${artist}</text>
    <rect x="50" y="180" width="200" height="80" fill="${colors.accent}" stroke="${colors.text}" stroke-width="2"/>
  </svg>`;
};

const artworks = [
  {
    filename: 'mondrian.png',
    title: 'Composition II',
    artist: 'Mondrian',
    colors: { background: '#ffffff', text: '#000000', accent: '#ff0000' }
  },
  {
    filename: 'duchamp.png', 
    title: 'Fountain',
    artist: 'Duchamp',
    colors: { background: '#f0f0f0', text: '#333333', accent: '#666666' }
  },
  {
    filename: 'malevich.png',
    title: 'Black Square',
    artist: 'Malevich', 
    colors: { background: '#ffffff', text: '#000000', accent: '#000000' }
  },
  {
    filename: 'warhol.png',
    title: 'Soup Cans',
    artist: 'Warhol',
    colors: { background: '#ffffff', text: '#000000', accent: '#ff6600' }
  },
  {
    filename: 'pollock.png',
    title: 'Lavender Mist',
    artist: 'Pollock',
    colors: { background: '#f0f0f0', text: '#333333', accent: '#9b59b6' }
  },
  {
    filename: 'hirst.png',
    title: 'Shark in Formaldehyde',
    artist: 'Hirst',
    colors: { background: '#e8f4f8', text: '#2c3e50', accent: '#3498db' }
  }
];

// Create the artworks directory if it doesn't exist
const artworksDir = path.join(__dirname, '..', 'assets', 'artworks');
if (!fs.existsSync(artworksDir)) {
  fs.mkdirSync(artworksDir, { recursive: true });
}

// Generate SVG files for each artwork
artworks.forEach(artwork => {
  const svg = createArtworkSVG(artwork.title, artwork.artist, artwork.colors);
  const filePath = path.join(artworksDir, artwork.filename.replace('.png', '.svg'));
  fs.writeFileSync(filePath, svg);
  console.log(`Created ${artwork.filename.replace('.png', '.svg')}`);
});

console.log('Demo artwork images created!');
console.log('Note: These are SVG placeholders. For a real demo, you would use actual artwork images.');
