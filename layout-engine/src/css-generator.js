/**
 * CSS Generator
 * Generates CSS from Design JSON Schema
 */

const { generateColorScheme } = require('./color-mapper');

/**
 * Generate complete CSS from design JSON
 */
function generateCSS(designJSON) {
  const colorScheme = generateColorScheme(designJSON.colors);
  const spacing = designJSON.spacing || {};
  const typography = designJSON.typography || {};
  const responsive = designJSON.responsive || {};
  
  const css = `
/* Layout Engine Generated CSS */
:root {
  /* Colors */
  --color-primary: ${colorScheme.primary};
  --color-secondary: ${colorScheme.secondary};
  --color-accent: ${colorScheme.accent};
  --color-neutral: ${colorScheme.neutral};
  --color-background: ${colorScheme.background};
  --color-text: ${colorScheme.text};
  
  /* Spacing Scale (8pt system) */
  --spacing-unit: ${spacing.unit || 8}px;
  ${generateSpacingScale(spacing.scale || [])}
  
  /* Typography */
  ${generateTypographyVariables(typography)}
  
  /* Layout */
  --container-max-width: 1280px;
  --container-padding: ${getSpacingValue(spacing.sections?.padding?.horizontal || 32, spacing.unit || 8)}px;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: ${getFontStack(typography.families?.primary || 'sans-serif')};
  font-size: ${typography.scale?.body?.font_size || 18}px;
  line-height: ${typography.scale?.body?.line_height || 1.6};
  color: var(--color-text);
  background-color: var(--color-background);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.container {
  max-width: var(--container-max-width);
  margin: 0 auto;
  padding: 0 var(--container-padding);
}

/* Layout Types */
${generateLayoutTypeCSS(designJSON.layout_type, designJSON.spacing, designJSON.alignment)}

/* Sections */
${generateSectionsCSS(designJSON.sections || [], typography, spacing, colorScheme)}

/* Typography Scale */
${generateTypographyCSS(typography)}

/* Responsive */
${generateResponsiveCSS(responsive, typography, spacing)}

/* Utilities */
${generateUtilityClasses(spacing, typography)}
`;

  return css.trim();
}

/**
 * Generate spacing scale CSS variables
 */
function generateSpacingScale(scale) {
  return scale.map((value, index) => `  --spacing-${index}: ${value}px;`).join('\n');
}

/**
 * Get spacing value (ensure 8pt grid)
 */
function getSpacingValue(value, unit = 8) {
  return Math.round(value / unit) * unit;
}

/**
 * Generate typography CSS variables
 */
function generateTypographyVariables(typography) {
  const scale = typography.scale || {};
  let css = '';
  
  ['title', 'subtitle', 'body', 'caption'].forEach(level => {
    const config = scale[level] || {};
    css += `  --font-${level}-size: ${config.font_size || 18}px;\n`;
    css += `  --font-${level}-line-height: ${config.line_height || 1.6};\n`;
    css += `  --font-${level}-letter-spacing: ${config.letter_spacing || 0}px;\n`;
    css += `  --font-${level}-weight: ${config.weight || 400};\n`;
  });
  
  return css;
}

/**
 * Generate layout type CSS (Grid/Flexbox)
 */
function generateLayoutTypeCSS(layoutType, spacing, alignment) {
  const baseGap = getSpacingValue(spacing.sections?.gap || 32, spacing.unit || 8);
  
  switch (layoutType) {
    case 'hero':
      return `
.layout-hero {
  display: flex;
  flex-direction: column;
  align-items: ${alignment?.horizontal || 'center'};
  justify-content: ${alignment?.vertical || 'center'};
  min-height: 100vh;
  gap: ${baseGap}px;
  padding: ${getSpacingValue(spacing.sections?.padding?.vertical || 64, spacing.unit || 8)}px ${getSpacingValue(spacing.sections?.padding?.horizontal || 32, spacing.unit || 8)}px;
}
`;
    
    case 'split':
      return `
.layout-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${baseGap}px;
  align-items: center;
  min-height: 100vh;
  padding: ${getSpacingValue(spacing.sections?.padding?.vertical || 64, spacing.unit || 8)}px ${getSpacingValue(spacing.sections?.padding?.horizontal || 32, spacing.unit || 8)}px;
}

@media (max-width: 768px) {
  .layout-split {
    grid-template-columns: 1fr;
  }
}
`;
    
    case 'grid':
      return `
.layout-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${baseGap}px;
  padding: ${getSpacingValue(spacing.sections?.padding?.vertical || 64, spacing.unit || 8)}px ${getSpacingValue(spacing.sections?.padding?.horizontal || 32, spacing.unit || 8)}px;
}
`;
    
    case 'editorial':
      return `
.layout-editorial {
  display: grid;
  grid-template-columns: 1fr;
  max-width: 700px;
  margin: 0 auto;
  gap: ${baseGap}px;
  padding: ${getSpacingValue(spacing.sections?.padding?.vertical || 64, spacing.unit || 8)}px ${getSpacingValue(spacing.sections?.padding?.horizontal || 32, spacing.unit || 8)}px;
}
`;
    
    default:
      return `
.layout-${layoutType} {
  display: flex;
  flex-direction: column;
  gap: ${baseGap}px;
  padding: ${getSpacingValue(spacing.sections?.padding?.vertical || 64, spacing.unit || 8)}px ${getSpacingValue(spacing.sections?.padding?.horizontal || 32, spacing.unit || 8)}px;
}
`;
  }
}

/**
 * Generate section-specific CSS
 */
function generateSectionsCSS(sections, typography, spacing, colorScheme) {
  let css = '';
  
  sections.forEach(section => {
    const id = section.id;
    const hierarchy = section.hierarchy_level || 3;
    const layout = section.layout || {};
    const styling = section.styling || {};
    
    // Determine typography based on hierarchy
    let fontSize, lineHeight, fontWeight, letterSpacing;
    if (hierarchy === 1) {
      fontSize = typography.scale?.title?.font_size || 72;
      lineHeight = typography.scale?.title?.line_height || 1.2;
      fontWeight = typography.scale?.title?.weight || 700;
      letterSpacing = typography.scale?.title?.letter_spacing || -1.5;
    } else if (hierarchy === 2) {
      fontSize = typography.scale?.subtitle?.font_size || 24;
      lineHeight = typography.scale?.subtitle?.line_height || 1.5;
      fontWeight = typography.scale?.subtitle?.weight || 400;
      letterSpacing = typography.scale?.subtitle?.letter_spacing || 0;
    } else if (hierarchy === 3) {
      fontSize = typography.scale?.body?.font_size || 18;
      lineHeight = typography.scale?.body?.line_height || 1.6;
      fontWeight = typography.scale?.body?.weight || 400;
      letterSpacing = typography.scale?.body?.letter_spacing || 0.2;
    } else {
      fontSize = typography.scale?.caption?.font_size || 14;
      lineHeight = typography.scale?.caption?.line_height || 1.4;
      fontWeight = typography.scale?.caption?.weight || 400;
      letterSpacing = typography.scale?.caption?.letter_spacing || 0.5;
    }
    
    // Position
    const textAlign = layout.position?.x === 'center' ? 'center' : 
                     layout.position?.x === 'right' ? 'right' : 'left';
    
    // Width constraints
    const maxWidth = layout.width?.max || (layout.width?.base ? `${layout.width.base}%` : '100%');
    
    // Background
    const bgColor = styling.background === 'primary' ? colorScheme.primary :
                   styling.background === 'secondary' ? colorScheme.secondary :
                   styling.background === 'accent' ? colorScheme.accent :
                   styling.background === 'neutral' ? colorScheme.neutral :
                   'transparent';
    
    css += `
.section-${id} {
  font-size: ${fontSize}px;
  line-height: ${lineHeight};
  font-weight: ${fontWeight};
  letter-spacing: ${letterSpacing}px;
  text-align: ${textAlign};
  max-width: ${maxWidth};
  width: 100%;
  color: var(--color-text);
  ${bgColor !== 'transparent' ? `background-color: ${bgColor};` : ''}
  ${styling.border_radius ? `border-radius: ${styling.border_radius}px;` : ''}
  ${generateShadow(styling.shadow)}
  ${generateOpticalCentering(fontSize, alignment?.optical)}
}
`;
  });
  
  return css;
}

/**
 * Generate shadow CSS
 */
function generateShadow(shadowType) {
  if (!shadowType || shadowType === 'none') return '';
  
  const shadows = {
    subtle: '0 2px 4px rgba(0, 0, 0, 0.05)',
    medium: '0 4px 8px rgba(0, 0, 0, 0.1)',
    strong: '0 8px 16px rgba(0, 0, 0, 0.15)',
    lifted: '0 12px 24px rgba(0, 0, 0, 0.2)'
  };
  
  return `box-shadow: ${shadows[shadowType] || shadows.subtle};`;
}

/**
 * Generate optical centering adjustment
 */
function generateOpticalCentering(fontSize, opticalConfig) {
  if (!opticalConfig?.enabled || fontSize < 48) return '';
  
  const adjustment = opticalConfig.adjustment || 2;
  return `transform: translateY(-${adjustment}px);`;
}

/**
 * Generate typography CSS classes
 */
function generateTypographyCSS(typography) {
  const scale = typography.scale || {};
  let css = '';
  
  ['title', 'subtitle', 'body', 'caption'].forEach(level => {
    const config = scale[level] || {};
    css += `
.typography-${level} {
  font-size: ${config.font_size || 18}px;
  line-height: ${config.line_height || 1.6};
  letter-spacing: ${config.letter_spacing || 0}px;
  font-weight: ${config.weight || 400};
}
`;
  });
  
  return css;
}

/**
 * Generate responsive CSS
 */
function generateResponsiveCSS(responsive, typography, spacing) {
  const breakpoints = responsive.breakpoints || {};
  const behavior = responsive.behavior || {};
  const scaling = responsive.scaling || {};
  
  const fontScale = scaling.font_scale_factor || 0.875;
  const spacingScale = scaling.spacing_scale_factor || 0.75;
  
  return `
/* Mobile */
@media (max-width: ${breakpoints.mobile || 375}px) {
  body {
    font-size: ${Math.round((typography.scale?.body?.font_size || 18) * fontScale)}px;
  }
  
  .container {
    padding: 0 ${getSpacingValue((spacing.sections?.padding?.horizontal || 32) * spacingScale, spacing.unit || 8)}px;
  }
}

/* Tablet */
@media (min-width: ${(breakpoints.mobile || 375) + 1}px) and (max-width: ${breakpoints.tablet || 768}px) {
  /* Tablet-specific styles */
}

/* Desktop */
@media (min-width: ${(breakpoints.desktop || 1280) + 1}px) {
  /* Desktop-specific styles */
}
`;
}

/**
 * Generate utility classes
 */
function generateUtilityClasses(spacing, typography) {
  const scale = spacing.scale || [0, 8, 16, 24, 32, 48, 64];
  
  return `
/* Spacing Utilities */
${scale.map(value => `
.mt-${value} { margin-top: ${value}px; }
.mb-${value} { margin-bottom: ${value}px; }
.pt-${value} { padding-top: ${value}px; }
.pb-${value} { padding-bottom: ${value}px; }
`).join('')}
`;
}

/**
 * Get font stack from semantic family
 */
function getFontStack(family) {
  const stacks = {
    'sans-serif': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    'serif': 'Georgia, "Times New Roman", Times, serif',
    'monospace': '"SF Mono", Monaco, "Cascadia Code", "Roboto Mono", Consolas, "Courier New", monospace',
    'display': 'Impact, "Arial Black", "Helvetica Condensed", sans-serif',
    'handwriting': '"Brush Script MT", "Comic Sans MS", cursive'
  };
  
  return stacks[family] || stacks['sans-serif'];
}

module.exports = {
  generateCSS,
  getSpacingValue,
  getFontStack
};
