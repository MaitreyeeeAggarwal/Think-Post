/**
 * HTML Generator
 * Generates HTML DOM structure from Design JSON Schema
 */

/**
 * Generate HTML from design JSON
 */
function generateHTML(designJSON) {
  const layoutType = designJSON.layout_type || 'hero';
  const sections = designJSON.sections || [];
  const visualHierarchy = designJSON.visual_hierarchy || {};
  
  // Sort sections by order (z-index) and hierarchy
  const sortedSections = [...sections].sort((a, b) => {
    const orderA = a.layout?.order || 0;
    const orderB = b.layout?.order || 0;
    if (orderA !== orderB) return orderA - orderB;
    return (a.hierarchy_level || 3) - (b.hierarchy_level || 3);
  });
  
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${getTitleFromSections(sections)}</title>
  <style id="layout-styles">
    /* CSS will be injected here */
  </style>
</head>
<body>
  <div class="container">
    <main class="layout-${layoutType}">
      ${generateSectionsHTML(sortedSections, visualHierarchy)}
    </main>
  </div>
</body>
</html>`;

  return html;
}

/**
 * Generate HTML for all sections
 */
function generateSectionsHTML(sections, visualHierarchy) {
  return sections.map(section => {
    return generateSectionHTML(section, visualHierarchy);
  }).join('\n      ');
}

/**
 * Generate HTML for a single section
 */
function generateSectionHTML(section, visualHierarchy) {
  const id = section.id;
  const type = section.type;
  const content = section.content || {};
  const hierarchy = section.hierarchy_level || 3;
  const layout = section.layout || {};
  
  // Determine semantic HTML element based on type
  const tagName = getSemanticTag(type, hierarchy);
  
  // Determine CSS classes
  const classes = [
    `section-${id}`,
    `section-type-${type}`,
    `hierarchy-level-${hierarchy}`,
    ...(visualHierarchy.primary_focus?.includes(id) ? ['primary-focus'] : []),
    ...(visualHierarchy.secondary_focus?.includes(id) ? ['secondary-focus'] : []),
    ...(visualHierarchy.tertiary_focus?.includes(id) ? ['tertiary-focus'] : [])
  ].filter(Boolean).join(' ');
  
  // Get text content (use placeholder if text is empty)
  const textContent = content.text || content.placeholder || '';
  
  // Generate attributes
  const attributes = generateSectionAttributes(section, layout);
  
  return `<${tagName} class="${classes}" ${attributes}>
        ${escapeHTML(textContent)}
      </${tagName}>`;
}

/**
 * Get semantic HTML tag based on section type and hierarchy
 */
function getSemanticTag(type, hierarchy) {
  if (hierarchy === 1 && (type === 'header' || type === 'hero')) {
    return 'h1';
  }
  if (hierarchy === 2 && (type === 'content' || type === 'hero')) {
    return 'h2';
  }
  if (hierarchy <= 3 && type === 'content') {
    return 'p';
  }
  
  // Default mapping
  const tagMap = {
    'header': 'header',
    'hero': 'h1',
    'content': 'p',
    'feature': 'section',
    'testimonial': 'blockquote',
    'cta': 'div',
    'footer': 'footer',
    'sidebar': 'aside',
    'image': 'figure',
    'video': 'div',
    'stat': 'div',
    'quote': 'blockquote'
  };
  
  return tagMap[type] || 'div';
}

/**
 * Generate section attributes (data-*, aria-*, etc.)
 */
function generateSectionAttributes(section, layout) {
  const attrs = [];
  
  // Data attributes for styling hooks
  if (layout.position) {
    attrs.push(`data-position-x="${layout.position.x}"`);
    attrs.push(`data-position-y="${layout.position.y}"`);
  }
  
  if (layout.width) {
    attrs.push(`data-width-base="${layout.width.base}"`);
    if (layout.width.max) {
      attrs.push(`data-width-max="${layout.width.max}"`);
    }
  }
  
  // Accessibility
  if (section.hierarchy_level === 1) {
    attrs.push('role="banner"');
  }
  
  return attrs.join(' ');
}

/**
 * Get page title from sections
 */
function getTitleFromSections(sections) {
  const heroSection = sections.find(s => s.type === 'hero' || s.hierarchy_level === 1);
  if (heroSection?.content?.text) {
    return heroSection.content.text.substring(0, 60);
  }
  return 'Generated Layout';
}

/**
 * Escape HTML special characters
 */
function escapeHTML(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

module.exports = {
  generateHTML,
  generateSectionsHTML,
  generateSectionHTML,
  escapeHTML
};
