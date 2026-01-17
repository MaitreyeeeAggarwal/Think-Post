/**
 * Layout Renderer
 * Main entry point: Converts Design JSON → HTML + CSS
 */

const { generateHTML } = require('./html-generator');
const { generateCSS } = require('./css-generator');
const { validateDesignJSON } = require('./heuristics');

/**
 * Render layout from Design JSON
 * @param {Object} designJSON - Design JSON Schema
 * @returns {Object} { html, css, errors }
 */
function renderLayout(designJSON) {
  const errors = [];
  
  // Validate design JSON against heuristics
  const validation = validateDesignJSON(designJSON);
  if (validation.errors.length > 0) {
    errors.push(...validation.errors);
    console.warn('Design JSON validation warnings:', validation.errors);
  }
  
  // Generate CSS
  let css;
  try {
    css = generateCSS(designJSON);
  } catch (error) {
    errors.push(`CSS generation failed: ${error.message}`);
    css = '/* CSS generation error */';
  }
  
  // Generate HTML
  let html;
  try {
    html = generateHTML(designJSON);
  } catch (error) {
    errors.push(`HTML generation failed: ${error.message}`);
    html = '<html><body><p>HTML generation error</p></body></html>';
  }
  
  // Inject CSS into HTML
  html = html.replace('<style id="layout-styles">\n    /* CSS will be injected here */\n  </style>', `<style id="layout-styles">\n${css}\n  </style>`);
  
  return {
    html,
    css,
    errors: errors.length > 0 ? errors : null
  };
}

/**
 * Render to file (for testing/debugging)
 */
function renderToFile(designJSON, outputPath) {
  const fs = require('fs');
  const { html } = renderLayout(designJSON);
  fs.writeFileSync(outputPath, html, 'utf8');
  console.log(`✅ Layout rendered to: ${outputPath}`);
}

module.exports = {
  renderLayout,
  renderToFile
};
