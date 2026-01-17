/**
 * Color Mapper
 * Converts semantic color intents → actual hex colors
 */

const COLOR_PALETTES = {
  warm: {
    primary: '#FF6B35',    // Warm orange
    secondary: '#F7931E',  // Warm yellow-orange
    accent: '#E63946',     // Warm red
    neutral: '#8B7355',    // Warm brown
    background: '#FFF9F0', // Warm off-white
    text: '#2D1810'        // Warm dark brown
  },
  cool: {
    primary: '#0066CC',    // Cool blue
    secondary: '#4A90E2',  // Light blue
    accent: '#00B4D8',     // Cyan
    neutral: '#6B7B8C',    // Cool gray-blue
    background: '#F5F8FA', // Cool off-white
    text: '#1A1A2E'        // Cool dark blue
  },
  neutral: {
    primary: '#4A4A4A',    // Neutral gray
    secondary: '#808080',  // Medium gray
    accent: '#333333',     // Dark gray
    neutral: '#CCCCCC',    // Light gray
    background: '#FFFFFF', // Pure white
    text: '#1A1A1A'        // Off-black
  },
  vibrant: {
    primary: '#7C5CFF',    // Vibrant purple
    secondary: '#FF3366',  // Vibrant pink
    accent: '#00FF88',     // Vibrant green
    neutral: '#6B73FF',    // Vibrant blue
    background: '#FFFFFF', // White
    text: '#0A0A0A'        // Black
  },
  muted: {
    primary: '#6B8E9F',    // Muted blue-gray
    secondary: '#9B9B9B',  // Muted gray
    accent: '#B8A082',     // Muted beige
    neutral: '#D4D4D4',    // Light gray
    background: '#FAFAFA', // Very light gray
    text: '#4A4A4A'        // Medium gray
  },
  dark: {
    primary: '#2C3E50',    // Dark blue-gray
    secondary: '#34495E',  // Darker blue-gray
    accent: '#3498DB',     // Bright blue
    neutral: '#7F8C8D',    // Medium gray
    background: '#1A1A1A', // Dark background
    text: '#E0E0E0'        // Light text
  },
  light: {
    primary: '#E8E8E8',    // Light gray
    secondary: '#F5F5F5',  // Very light gray
    accent: '#D0D0D0',     // Medium-light gray
    neutral: '#CCCCCC',    // Light gray
    background: '#FFFFFF', // White
    text: '#333333'        // Dark gray
  }
};

const BACKGROUND_COLORS = {
  'white': '#FFFFFF',
  'light-gray': '#F5F5F5',
  'dark': '#1A1A1A',
  'black': '#000000',
  'tinted': '#FFF9F0', // Warm tint
  'gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
};

const TEXT_COLORS = {
  'dark': '#1A1A1A',           // Off-black
  'light': '#E0E0E0',          // Light gray
  'medium': '#4A4A4A',         // Medium gray
  'high-contrast': '#000000',  // Pure black
  'low-contrast': '#6B6B6B'    // Medium-light gray
};

/**
 * Map semantic color to hex value
 */
function mapColor(semanticColor, colorType = 'primary') {
  if (!semanticColor) return COLOR_PALETTES.neutral[colorType];
  
  const palette = COLOR_PALETTES[semanticColor] || COLOR_PALETTES.neutral;
  return palette[colorType] || palette.primary;
}

/**
 * Get background color
 */
function getBackgroundColor(intent) {
  return BACKGROUND_COLORS[intent] || BACKGROUND_COLORS.white;
}

/**
 * Get text color
 */
function getTextColor(intent) {
  return TEXT_COLORS[intent] || TEXT_COLORS.dark;
}

/**
 * Calculate contrast ratio (WCAG compliance)
 */
function getContrastRatio(color1, color2) {
  const l1 = getLuminance(color1);
  const l2 = getLuminance(color2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Calculate relative luminance
 */
function getLuminance(hex) {
  const rgb = hexToRgb(hex);
  const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(val => {
    val = val / 255;
    return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Convert hex to RGB
 */
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : { r: 0, g: 0, b: 0 };
}

/**
 * Ensure WCAG AA compliance (4.5:1 minimum)
 */
function ensureAccessibleContrast(textColor, backgroundColor) {
  const contrast = getContrastRatio(textColor, backgroundColor);
  if (contrast >= 4.5) return textColor;
  
  // Adjust text color for better contrast
  const bgLum = getLuminance(backgroundColor);
  if (bgLum > 0.5) {
    // Light background, use darker text
    return '#1A1A1A'; // Off-black
  } else {
    // Dark background, use lighter text
    return '#E0E0E0'; // Light gray
  }
}

/**
 * Generate color scheme from design JSON
 */
function generateColorScheme(colors) {
  const palette = colors.palette || {};
  const bgColor = getBackgroundColor(palette.background);
  const textColor = getTextColor(palette.text);
  
  return {
    primary: mapColor(palette.primary, 'primary'),
    secondary: mapColor(palette.secondary, 'secondary'),
    accent: mapColor(palette.accent, 'accent'),
    neutral: mapColor(palette.neutral, 'neutral'),
    background: bgColor,
    text: ensureAccessibleContrast(textColor, bgColor),
    // Semantic colors
    success: mapColor(palette[colors.semantic?.success || 'accent'], colors.semantic?.success || 'accent'),
    warning: mapColor(palette[colors.semantic?.warning || 'accent'], colors.semantic?.warning || 'accent'),
    error: mapColor(palette[colors.semantic?.error || 'accent'], colors.semantic?.error || 'accent'),
    info: mapColor(palette[colors.semantic?.info || 'primary'], colors.semantic?.info || 'primary')
  };
}

module.exports = {
  mapColor,
  getBackgroundColor,
  getTextColor,
  generateColorScheme,
  getContrastRatio,
  ensureAccessibleContrast
};
