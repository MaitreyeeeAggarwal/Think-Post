/**
 * Example Usage
 * Demonstrates how to use the layout engine
 */

const { renderLayout } = require('../src/renderer');
const fs = require('fs');
const path = require('path');

// Load example JSON
const designJSON = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'hero-layout.json'), 'utf8')
);

// Render layout
console.log('🔄 Rendering layout...\n');
const { html, css, errors } = renderLayout(designJSON);

if (errors) {
  console.warn('⚠️  Warnings:', errors);
}

// Save output
const outputPath = path.join(__dirname, 'output.html');
fs.writeFileSync(outputPath, html, 'utf8');

console.log('✅ Layout rendered successfully!');
console.log(`📄 HTML + CSS written to: ${outputPath}`);
console.log(`📏 HTML size: ${(html.length / 1024).toFixed(2)} KB`);
console.log(`🎨 CSS size: ${(css.length / 1024).toFixed(2)} KB`);

// Preview in browser (optional)
console.log('\n💡 To preview:');
console.log(`   Open ${outputPath} in your browser`);
