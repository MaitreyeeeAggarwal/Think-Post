/**
 * Design Heuristics Validator
 * Enforces design rules on Design JSON
 */

/**
 * Validate design JSON against heuristics
 */
function validateDesignJSON(designJSON) {
  const errors = [];
  const warnings = [];
  
  // Validate spacing (8pt grid)
  if (designJSON.spacing) {
    validateSpacing(designJSON.spacing, errors, warnings);
  }
  
  // Validate typography
  if (designJSON.typography) {
    validateTypography(designJSON.typography, errors, warnings);
  }
  
  // Validate hierarchy
  if (designJSON.sections) {
    validateHierarchy(designJSON.sections, errors, warnings);
  }
  
  // Validate alignment
  if (designJSON.alignment) {
    validateAlignment(designJSON.alignment, errors, warnings);
  }
  
  return { errors, warnings, valid: errors.length === 0 };
}

/**
 * Validate spacing (8pt grid, progressive scale)
 */
function validateSpacing(spacing, errors, warnings) {
  const unit = spacing.unit || 8;
  const scale = spacing.sections || {};
  
  // Check padding values are multiples of unit
  [scale.padding?.vertical, scale.padding?.horizontal, scale.gap].forEach(value => {
    if (value && value % unit !== 0) {
      warnings.push(`Spacing value ${value} is not a multiple of ${unit} (8pt grid violation)`);
    }
  });
  
  // Check spacing scale is progressive
  if (spacing.scale && spacing.scale.length > 1) {
    for (let i = 1; i < spacing.scale.length; i++) {
      const diff = spacing.scale[i] - spacing.scale[i - 1];
      if (diff > 24 && spacing.scale[i] - spacing.scale[i - 1] < 8) {
        warnings.push(`Large spacing jump detected: ${spacing.scale[i - 1]} → ${spacing.scale[i]} (should be progressive)`);
      }
    }
  }
}

/**
 * Validate typography (max 2 families, size ratios)
 */
function validateTypography(typography, errors, warnings) {
  const families = typography.families || {};
  const uniqueFamilies = new Set([families.primary, families.secondary].filter(Boolean));
  
  if (uniqueFamilies.size > 2) {
    errors.push('Typography: Maximum 2 font families allowed');
  }
  
  // Validate hierarchy ratios
  const scale = typography.scale || {};
  if (scale.title && scale.subtitle) {
    const ratio = scale.title.font_size / scale.subtitle.font_size;
    if (ratio < 1.5 || ratio > 2.5) {
      warnings.push(`Title/Subtitle size ratio ${ratio.toFixed(2)} should be between 1.5-2.5`);
    }
  }
  
  // Validate line height ranges
  if (scale.body && (scale.body.line_height < 1.4 || scale.body.line_height > 1.8)) {
    warnings.push(`Body line-height ${scale.body.line_height} should be 1.4-1.8`);
  }
}

/**
 * Validate hierarchy (max 5 levels, one primary focus)
 */
function validateHierarchy(sections, errors, warnings) {
  const hierarchyLevels = new Set(sections.map(s => s.hierarchy_level || 3));
  
  if (hierarchyLevels.size > 5) {
    errors.push('Hierarchy: Maximum 5 hierarchy levels allowed');
  }
  
  const primaryCount = sections.filter(s => (s.hierarchy_level || 3) === 1).length;
  if (primaryCount > 1) {
    warnings.push(`Multiple primary focus elements (${primaryCount}). Consider using only one.`);
  }
}

/**
 * Validate alignment
 */
function validateAlignment(alignment, errors, warnings) {
  // Optical centering adjustments should be small
  if (alignment.optical?.adjustment && Math.abs(alignment.optical.adjustment) > 16) {
    warnings.push(`Optical centering adjustment ${alignment.optical.adjustment}px is unusually large`);
  }
}

module.exports = {
  validateDesignJSON,
  validateSpacing,
  validateTypography,
  validateHierarchy,
  validateAlignment
};
