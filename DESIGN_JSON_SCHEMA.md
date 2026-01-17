# Design Layout JSON Schema
## Strict Schema for AI-Generated Templates

---

## 📋 COMPLETE JSON SCHEMA

```json
{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "type": "object",
  "required": ["layout_type", "sections", "typography", "spacing", "alignment", "colors", "responsive"],
  "properties": {
    "layout_type": {
      "type": "string",
      "enum": ["hero", "split", "grid", "editorial", "timeline", "card", "magazine", "dashboard"]
    },
    "sections": {
      "type": "array",
      "items": {
        "type": "object",
        "required": ["id", "type", "content", "hierarchy_level", "layout"],
        "properties": {
          "id": {
            "type": "string",
            "pattern": "^[a-z0-9-_]+$"
          },
          "type": {
            "type": "string",
            "enum": ["header", "hero", "content", "feature", "testimonial", "cta", "footer", "sidebar", "image", "video", "stat", "quote"]
          },
          "content": {
            "type": "object",
            "required": ["text"],
            "properties": {
              "text": {
                "type": "string"
              },
              "placeholder": {
                "type": "string"
              }
            }
          },
          "hierarchy_level": {
            "type": "integer",
            "minimum": 1,
            "maximum": 5,
            "description": "1 = primary (most prominent), 5 = tertiary (least prominent)"
          },
          "layout": {
            "type": "object",
            "required": ["position", "width", "order"],
            "properties": {
              "position": {
                "type": "object",
                "required": ["x", "y"],
                "properties": {
                  "x": {
                    "type": "string",
                    "enum": ["left", "center", "right", "full"]
                  },
                  "y": {
                    "type": "string",
                    "enum": ["top", "middle", "bottom", "auto"]
                  }
                }
              },
              "width": {
                "type": "object",
                "required": ["base", "max"],
                "properties": {
                  "base": {
                    "type": "integer",
                    "minimum": 1,
                    "maximum": 100,
                    "description": "Percentage width (1-100)"
                  },
                  "max": {
                    "type": "integer",
                    "minimum": 200,
                    "description": "Maximum width in pixels"
                  }
                }
              },
              "order": {
                "type": "integer",
                "minimum": 0,
                "description": "Z-order for stacking (0 = background, higher = foreground)"
              }
            }
          },
          "styling": {
            "type": "object",
            "properties": {
              "background": {
                "type": "string",
                "enum": ["transparent", "primary", "secondary", "accent", "neutral", "overlay"]
              },
              "border_radius": {
                "type": "integer",
                "minimum": 0,
                "maximum": 64,
                "description": "Border radius in 8pt units (0, 8, 16, 24, 32, 48, 64)"
              },
              "shadow": {
                "type": "string",
                "enum": ["none", "subtle", "medium", "strong", "lifted"]
              }
            }
          }
        }
      }
    },
    "typography": {
      "type": "object",
      "required": ["scale", "families", "hierarchy"],
      "properties": {
        "scale": {
          "type": "object",
          "required": ["title", "subtitle", "body", "caption"],
          "properties": {
            "title": {
              "type": "object",
              "required": ["font_size", "line_height", "letter_spacing", "weight"],
              "properties": {
                "font_size": {
                  "type": "integer",
                  "minimum": 16,
                  "maximum": 120,
                  "description": "Base font size in pixels"
                },
                "line_height": {
                  "type": "number",
                  "minimum": 1.0,
                  "maximum": 2.0,
                  "description": "Multiplier of font_size"
                },
                "letter_spacing": {
                  "type": "number",
                  "minimum": -2.0,
                  "maximum": 5.0,
                  "description": "Letter spacing in pixels"
                },
                "weight": {
                  "type": "integer",
                  "enum": [300, 400, 500, 600, 700, 800, 900]
                }
              }
            },
            "subtitle": {
              "type": "object",
              "required": ["font_size", "line_height", "letter_spacing", "weight"],
              "properties": {
                "font_size": {
                  "type": "integer",
                  "minimum": 14,
                  "maximum": 64
                },
                "line_height": {
                  "type": "number",
                  "minimum": 1.0,
                  "maximum": 2.0
                },
                "letter_spacing": {
                  "type": "number",
                  "minimum": -1.0,
                  "maximum": 3.0
                },
                "weight": {
                  "type": "integer",
                  "enum": [300, 400, 500, 600, 700]
                }
              }
            },
            "body": {
              "type": "object",
              "required": ["font_size", "line_height", "letter_spacing", "weight"],
              "properties": {
                "font_size": {
                  "type": "integer",
                  "minimum": 14,
                  "maximum": 24
                },
                "line_height": {
                  "type": "number",
                  "minimum": 1.4,
                  "maximum": 1.8
                },
                "letter_spacing": {
                  "type": "number",
                  "minimum": -0.5,
                  "maximum": 1.5
                },
                "weight": {
                  "type": "integer",
                  "enum": [300, 400, 500]
                }
              }
            },
            "caption": {
              "type": "object",
              "required": ["font_size", "line_height", "letter_spacing", "weight"],
              "properties": {
                "font_size": {
                  "type": "integer",
                  "minimum": 12,
                  "maximum": 16
                },
                "line_height": {
                  "type": "number",
                  "minimum": 1.2,
                  "maximum": 1.6
                },
                "letter_spacing": {
                  "type": "number",
                  "minimum": 0,
                  "maximum": 2.0
                },
                "weight": {
                  "type": "integer",
                  "enum": [300, 400, 500]
                }
              }
            }
          }
        },
        "families": {
          "type": "object",
          "required": ["primary", "secondary"],
          "properties": {
            "primary": {
              "type": "string",
              "enum": ["sans-serif", "serif", "monospace", "display", "handwriting"]
            },
            "secondary": {
              "type": "string",
              "enum": ["sans-serif", "serif", "monospace", "display", "handwriting"]
            }
          }
        },
        "hierarchy": {
          "type": "object",
          "required": ["contrast_ratio", "size_ratio", "weight_distribution"],
          "properties": {
            "contrast_ratio": {
              "type": "number",
              "minimum": 1.5,
              "maximum": 10.0,
              "description": "Minimum contrast ratio between hierarchy levels"
            },
            "size_ratio": {
              "type": "number",
              "minimum": 1.2,
              "maximum": 3.0,
              "description": "Size ratio between hierarchy levels (e.g., 1.5 = 50% larger per level)"
            },
            "weight_distribution": {
              "type": "string",
              "enum": ["subtle", "moderate", "bold", "extreme"],
              "description": "How aggressively weight changes between levels"
            }
          }
        }
      }
    },
    "spacing": {
      "type": "object",
      "required": ["unit", "scale", "sections"],
      "properties": {
        "unit": {
          "type": "integer",
          "enum": [4, 8],
          "description": "Base spacing unit in pixels (4pt or 8pt system)"
        },
        "scale": {
          "type": "array",
          "items": {
            "type": "integer",
            "minimum": 0,
            "maximum": 128
          },
          "minItems": 6,
          "maxItems": 12,
          "description": "Spacing scale array (e.g., [0, 8, 16, 24, 32, 48, 64, 96, 128])"
        },
        "sections": {
          "type": "object",
          "required": ["padding", "gap", "margin"],
          "properties": {
            "padding": {
              "type": "object",
              "required": ["vertical", "horizontal"],
              "properties": {
                "vertical": {
                  "type": "integer",
                  "minimum": 0,
                  "maximum": 256,
                  "description": "Vertical padding in spacing units"
                },
                "horizontal": {
                  "type": "integer",
                  "minimum": 0,
                  "maximum": 256,
                  "description": "Horizontal padding in spacing units"
                }
              }
            },
            "gap": {
              "type": "integer",
              "minimum": 0,
              "maximum": 128,
              "description": "Gap between sections in spacing units"
            },
            "margin": {
              "type": "object",
              "required": ["top", "bottom"],
              "properties": {
                "top": {
                  "type": "integer",
                  "minimum": 0,
                  "maximum": 256
                },
                "bottom": {
                  "type": "integer",
                  "minimum": 0,
                  "maximum": 256
                }
              }
            }
          }
        },
        "rhythm": {
          "type": "object",
          "properties": {
            "baseline_grid": {
              "type": "integer",
              "minimum": 4,
              "maximum": 16,
              "description": "Baseline grid in pixels for vertical rhythm"
            },
            "vertical_rhythm": {
              "type": "boolean",
              "description": "Whether to enforce vertical rhythm alignment"
            }
          }
        }
      }
    },
    "alignment": {
      "type": "object",
      "required": ["horizontal", "vertical", "text", "optical"],
      "properties": {
        "horizontal": {
          "type": "string",
          "enum": ["left", "center", "right", "justified", "asymmetric"]
        },
        "vertical": {
          "type": "string",
          "enum": ["top", "center", "bottom", "baseline", "distributed"]
        },
        "text": {
          "type": "string",
          "enum": ["left", "center", "right", "justify"],
          "description": "Text alignment within sections"
        },
        "optical": {
          "type": "object",
          "properties": {
            "enabled": {
              "type": "boolean",
              "description": "Whether to use optical centering (adjusts for visual weight)"
            },
            "adjustment": {
              "type": "integer",
              "minimum": -16,
              "maximum": 16,
              "description": "Pixel adjustment for optical centering"
            }
          }
        }
      }
    },
    "colors": {
      "type": "object",
      "required": ["palette", "semantic", "contrast"],
      "properties": {
        "palette": {
          "type": "object",
          "required": ["primary", "secondary", "accent", "neutral", "background", "text"],
          "properties": {
            "primary": {
              "type": "string",
              "enum": ["warm", "cool", "neutral", "vibrant", "muted", "dark", "light"]
            },
            "secondary": {
              "type": "string",
              "enum": ["warm", "cool", "neutral", "vibrant", "muted", "dark", "light"]
            },
            "accent": {
              "type": "string",
              "enum": ["warm", "cool", "neutral", "vibrant", "muted", "dark", "light"]
            },
            "neutral": {
              "type": "string",
              "enum": ["warm", "cool", "neutral", "vibrant", "muted", "dark", "light"]
            },
            "background": {
              "type": "string",
              "enum": ["white", "light-gray", "dark", "black", "tinted", "gradient"]
            },
            "text": {
              "type": "string",
              "enum": ["dark", "light", "medium", "high-contrast", "low-contrast"]
            }
          }
        },
        "semantic": {
          "type": "object",
          "properties": {
            "success": {
              "type": "string",
              "enum": ["primary", "secondary", "accent", "neutral"]
            },
            "warning": {
              "type": "string",
              "enum": ["primary", "secondary", "accent", "neutral"]
            },
            "error": {
              "type": "string",
              "enum": ["primary", "secondary", "accent", "neutral"]
            },
            "info": {
              "type": "string",
              "enum": ["primary", "secondary", "accent", "neutral"]
            }
          }
        },
        "contrast": {
          "type": "object",
          "required": ["minimum", "enhanced"],
          "properties": {
            "minimum": {
              "type": "number",
              "minimum": 4.5,
              "maximum": 21.0,
              "description": "WCAG minimum contrast ratio (4.5 = AA, 7.0 = AAA)"
            },
            "enhanced": {
              "type": "boolean",
              "description": "Whether to use enhanced contrast (WCAG AAA)"
            }
          }
        }
      }
    },
    "responsive": {
      "type": "object",
      "required": ["breakpoints", "behavior", "scaling"],
      "properties": {
        "breakpoints": {
          "type": "object",
          "required": ["mobile", "tablet", "desktop", "wide"],
          "properties": {
            "mobile": {
              "type": "integer",
              "minimum": 320,
              "maximum": 768,
              "default": 375
            },
            "tablet": {
              "type": "integer",
              "minimum": 768,
              "maximum": 1024,
              "default": 768
            },
            "desktop": {
              "type": "integer",
              "minimum": 1024,
              "maximum": 1920,
              "default": 1280
            },
            "wide": {
              "type": "integer",
              "minimum": 1920,
              "maximum": 3840,
              "default": 1920
            }
          }
        },
        "behavior": {
          "type": "object",
          "required": ["layout_adaptation", "typography_scaling", "spacing_adjustment"],
          "properties": {
            "layout_adaptation": {
              "type": "string",
              "enum": ["fluid", "breakpoint", "container-query", "hybrid"]
            },
            "typography_scaling": {
              "type": "string",
              "enum": ["fixed", "fluid", "clamp", "viewport"]
            },
            "spacing_adjustment": {
              "type": "string",
              "enum": ["proportional", "fixed", "adaptive", "minimal"]
            }
          }
        },
        "scaling": {
          "type": "object",
          "properties": {
            "font_scale_factor": {
              "type": "number",
              "minimum": 0.5,
              "maximum": 1.5,
              "description": "Font scaling factor for mobile (e.g., 0.875 = 87.5%)"
            },
            "spacing_scale_factor": {
              "type": "number",
              "minimum": 0.5,
              "maximum": 1.0,
              "description": "Spacing scaling factor for mobile"
            }
          }
        }
      }
    },
    "visual_hierarchy": {
      "type": "object",
      "required": ["primary_focus", "secondary_focus", "tertiary_focus", "flow"],
      "properties": {
        "primary_focus": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Array of section IDs that should receive primary visual attention"
        },
        "secondary_focus": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Array of section IDs that should receive secondary attention"
        },
        "tertiary_focus": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Array of section IDs that should receive tertiary attention"
        },
        "flow": {
          "type": "string",
          "enum": ["f-pattern", "z-pattern", "top-down", "centered-radial", "asymmetric"],
          "description": "Visual flow pattern guiding user eye movement"
        }
      }
    }
  }
}
```

---

## 📝 EXAMPLE VALID JSON OUTPUT

```json
{
  "layout_type": "hero",
  "sections": [
    {
      "id": "hero-header",
      "type": "hero",
      "content": {
        "text": "Transform Your Ideas into Beautiful Designs",
        "placeholder": "Enter your hero headline"
      },
      "hierarchy_level": 1,
      "layout": {
        "position": {
          "x": "center",
          "y": "middle"
        },
        "width": {
          "base": 70,
          "max": 800
        },
        "order": 2
      },
      "styling": {
        "background": "transparent",
        "border_radius": 0,
        "shadow": "none"
      }
    },
    {
      "id": "hero-subtitle",
      "type": "content",
      "content": {
        "text": "Create stunning layouts with AI-powered design intelligence",
        "placeholder": "Enter your subtitle"
      },
      "hierarchy_level": 2,
      "layout": {
        "position": {
          "x": "center",
          "y": "auto"
        },
        "width": {
          "base": 60,
          "max": 600
        },
        "order": 2
      },
      "styling": {
        "background": "transparent",
        "border_radius": 0,
        "shadow": "none"
      }
    }
  ],
  "typography": {
    "scale": {
      "title": {
        "font_size": 72,
        "line_height": 1.2,
        "letter_spacing": -1.5,
        "weight": 700
      },
      "subtitle": {
        "font_size": 24,
        "line_height": 1.5,
        "letter_spacing": 0,
        "weight": 400
      },
      "body": {
        "font_size": 18,
        "line_height": 1.6,
        "letter_spacing": 0.2,
        "weight": 400
      },
      "caption": {
        "font_size": 14,
        "line_height": 1.4,
        "letter_spacing": 0.5,
        "weight": 400
      }
    },
    "families": {
      "primary": "sans-serif",
      "secondary": "serif"
    },
    "hierarchy": {
      "contrast_ratio": 2.5,
      "size_ratio": 1.75,
      "weight_distribution": "moderate"
    }
  },
  "spacing": {
    "unit": 8,
    "scale": [0, 8, 16, 24, 32, 48, 64, 96, 128],
    "sections": {
      "padding": {
        "vertical": 64,
        "horizontal": 32
      },
      "gap": 32,
      "margin": {
        "top": 0,
        "bottom": 0
      }
    },
    "rhythm": {
      "baseline_grid": 8,
      "vertical_rhythm": true
    }
  },
  "alignment": {
    "horizontal": "center",
    "vertical": "center",
    "text": "center",
    "optical": {
      "enabled": true,
      "adjustment": 2
    }
  },
  "colors": {
    "palette": {
      "primary": "cool",
      "secondary": "neutral",
      "accent": "vibrant",
      "neutral": "cool",
      "background": "white",
      "text": "dark"
    },
    "semantic": {
      "success": "accent",
      "warning": "accent",
      "error": "accent",
      "info": "primary"
    },
    "contrast": {
      "minimum": 4.5,
      "enhanced": false
    }
  },
  "responsive": {
    "breakpoints": {
      "mobile": 375,
      "tablet": 768,
      "desktop": 1280,
      "wide": 1920
    },
    "behavior": {
      "layout_adaptation": "fluid",
      "typography_scaling": "clamp",
      "spacing_adjustment": "proportional"
    },
    "scaling": {
      "font_scale_factor": 0.875,
      "spacing_scale_factor": 0.75
    }
  },
  "visual_hierarchy": {
    "primary_focus": ["hero-header"],
    "secondary_focus": ["hero-subtitle"],
    "tertiary_focus": [],
    "flow": "centered-radial"
  }
}
```

---

## 🔍 FIELD EXPLANATIONS

### **`layout_type`** (String, Required)
**Purpose**: Defines the overall layout structure template.

**Options**:
- `hero`: Centered focal point, single primary message
- `split`: Two-column layout, balanced content distribution
- `grid`: Multi-column grid system, modular content
- `editorial`: Magazine-style, text-heavy with typography focus
- `timeline`: Chronological flow, linear progression
- `card`: Card-based layout, modular pieces
- `magazine`: Editorial layout with multiple content zones
- `dashboard`: Data-focused, information-dense layout

**Usage**: Determines base CSS Grid/Flexbox structure.

---

### **`sections`** (Array, Required)
**Purpose**: Defines all content sections/components in the layout.

**Structure**:
- `id`: Unique identifier (lowercase, hyphenated) for CSS targeting
- `type`: Content category (header, hero, content, feature, etc.)
- `content.text`: Actual text content
- `content.placeholder`: Placeholder text for empty states
- `hierarchy_level`: 1-5 scale (1 = most prominent)
- `layout.position`: X/Y positioning (left/center/right, top/middle/bottom)
- `layout.width`: Percentage + max-width constraints
- `layout.order`: Z-index for stacking
- `styling`: Background, border-radius, shadow effects

**Usage**: Each section becomes a rendered HTML element with corresponding styles.

---

### **`typography.scale`** (Object, Required)
**Purpose**: Defines typographic scale for title, subtitle, body, caption.

**Properties per level**:
- `font_size`: Pixel size (title: 16-120px, subtitle: 14-64px, body: 14-24px, caption: 12-16px)
- `line_height`: Multiplier of font_size (1.0-2.0)
- `letter_spacing`: Tracking in pixels (-2 to 5px)
- `weight`: Font weight (300-900, standard scale)

**Usage**: Creates CSS font-size, line-height, letter-spacing, font-weight rules.

**Design Principle**: Maintains 1.2-1.75x size ratio between hierarchy levels for clear visual distinction.

---

### **`typography.families`** (Object, Required)
**Purpose**: Defines font family categories (semantic, not specific fonts).

**Options**:
- `sans-serif`: Modern, clean (Helvetica, Arial, Inter)
- `serif`: Traditional, readable (Georgia, Times)
- `monospace`: Technical, code (Courier, Monaco)
- `display`: Headings, decorative (Impact, Bebas)
- `handwriting`: Casual, personal (Comic Sans, Brush Script)

**Usage**: Maps to CSS font-family stacks (e.g., "sans-serif" → `font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`).

**Design Principle**: Maximum 2 families (primary + secondary) to maintain visual consistency.

---

### **`typography.hierarchy`** (Object, Required)
**Purpose**: Defines how typography creates visual hierarchy.

**Properties**:
- `contrast_ratio`: Minimum size/weight contrast between levels (1.5-10.0x)
- `size_ratio`: Multiplier between hierarchy levels (1.2-3.0x, e.g., 1.5 = 50% larger)
- `weight_distribution`: How aggressively weight changes ("subtle", "moderate", "bold", "extreme")

**Usage**: Validates that hierarchy is clearly established through size, weight, and spacing differences.

**Design Principle**: Ensures clear information hierarchy (users can scan and understand importance quickly).

---

### **`spacing.unit`** (Integer, Required)
**Purpose**: Base spacing unit for 8pt or 4pt design system.

**Options**: `4` or `8` pixels

**Usage**: All spacing values are multiples of this unit (8, 16, 24, 32, 48, 64, etc.).

**Design Principle**: Consistent spacing creates visual rhythm and reduces cognitive load.

---

### **`spacing.scale`** (Array, Required)
**Purpose**: Predefined spacing scale (e.g., [0, 8, 16, 24, 32, 48, 64, 96, 128]).

**Usage**: Only spacing values from this scale are used (prevents arbitrary spacing).

**Design Principle**: Limiting spacing options maintains consistency and speeds up design decisions.

---

### **`spacing.sections`** (Object, Required)
**Purpose**: Defines spacing between and within sections.

**Properties**:
- `padding.vertical/horizontal`: Internal spacing (0-256 units)
- `gap`: Space between sections (0-128 units)
- `margin.top/bottom`: External spacing (0-256 units)

**Usage**: Creates CSS padding, gap, and margin values.

**Design Principle**: Generous white space improves readability and creates visual breathing room.

---

### **`spacing.rhythm`** (Object, Optional)
**Purpose**: Vertical rhythm system for consistent baseline alignment.

**Properties**:
- `baseline_grid`: Grid size in pixels (4-16px, typically 8px)
- `vertical_rhythm`: Boolean to enforce baseline alignment

**Usage**: Aligns text baselines to a consistent grid for professional, magazine-quality layouts.

**Design Principle**: Baseline alignment creates visual harmony even with mixed font sizes.

---

### **`alignment.horizontal`** (String, Required)
**Purpose**: Overall horizontal alignment of layout elements.

**Options**:
- `left`: Left-aligned (traditional, readable)
- `center`: Center-aligned (modern, balanced)
- `right`: Right-aligned (asymmetric, dynamic)
- `justified`: Justified text (editorial, formal)
- `asymmetric`: Mixed alignment (creative, editorial)

**Usage**: Controls CSS `justify-content` and `text-align` properties.

---

### **`alignment.vertical`** (String, Required)
**Purpose**: Overall vertical alignment of layout elements.

**Options**:
- `top`: Top-aligned (content-first)
- `center`: Center-aligned (balanced, modern)
- `bottom`: Bottom-aligned (grounded, stable)
- `baseline`: Baseline-aligned (typographic precision)
- `distributed`: Distributed spacing (even, formal)

---

### **`alignment.optical`** (Object, Optional)
**Purpose**: Optical centering adjustment (accounts for visual weight).

**Properties**:
- `enabled`: Boolean to use optical adjustments
- `adjustment`: Pixel offset (-16 to +16px) to compensate for visual weight

**Usage**: Fine-tunes centering by shifting slightly (e.g., large text visually appears off-center if mathematically centered).

**Design Principle**: Optical centering looks more balanced than mathematical centering for asymmetric shapes.

---

### **`colors.palette`** (Object, Required)
**Purpose**: Semantic color palette (intent, not hex values).

**Options per property**:
- `primary/secondary/accent/neutral`: "warm", "cool", "neutral", "vibrant", "muted", "dark", "light"
- `background`: "white", "light-gray", "dark", "black", "tinted", "gradient"
- `text`: "dark", "light", "medium", "high-contrast", "low-contrast"

**Usage**: Maps to actual hex colors in layout engine based on design heuristics and accessibility requirements.

**Design Principle**: Semantic colors allow the engine to choose appropriate hex values while maintaining design intent.

---

### **`colors.semantic`** (Object, Optional)
**Purpose**: Maps semantic meanings (success, warning, error, info) to palette colors.

**Usage**: Ensures consistent use of colors for UI feedback states.

---

### **`colors.contrast`** (Object, Required)
**Purpose**: Defines accessibility contrast requirements.

**Properties**:
- `minimum`: WCAG contrast ratio (4.5 = AA, 7.0 = AAA)
- `enhanced`: Boolean for AAA compliance

**Usage**: Layout engine enforces minimum contrast when selecting actual hex colors.

**Design Principle**: Accessibility-first design ensures readability for all users.

---

### **`responsive.breakpoints`** (Object, Required)
**Purpose**: Defines viewport breakpoints for responsive behavior.

**Properties**: `mobile` (320-768px), `tablet` (768-1024px), `desktop` (1024-1920px), `wide` (1920-3840px)

**Usage**: Creates CSS media queries for responsive layouts.

---

### **`responsive.behavior`** (Object, Required)
**Purpose**: Defines how layout adapts to different screen sizes.

**Properties**:
- `layout_adaptation`: "fluid" (continuous), "breakpoint" (discrete), "container-query" (element-based), "hybrid"
- `typography_scaling`: "fixed", "fluid", "clamp", "viewport" (CSS clamp/vw units)
- `spacing_adjustment`: "proportional", "fixed", "adaptive", "minimal"

**Usage**: Determines CSS techniques (flexbox, grid, clamp, viewport units) for responsive behavior.

---

### **`responsive.scaling`** (Object, Optional)
**Purpose**: Defines scaling factors for mobile devices.

**Properties**:
- `font_scale_factor`: Font size multiplier for mobile (0.5-1.5, typically 0.875 = 87.5%)
- `spacing_scale_factor`: Spacing multiplier for mobile (0.5-1.0, typically 0.75)

**Usage**: Reduces font/spacing sizes on mobile for better fit and readability.

**Design Principle**: Smaller screens need proportionally smaller elements to prevent overcrowding.

---

### **`visual_hierarchy`** (Object, Required)
**Purpose**: Defines which sections receive primary, secondary, tertiary attention.

**Properties**:
- `primary_focus`: Array of section IDs that should be most prominent
- `secondary_focus`: Array of section IDs for secondary attention
- `tertiary_focus`: Array of section IDs for tertiary attention
- `flow`: Visual flow pattern ("f-pattern", "z-pattern", "top-down", "centered-radial", "asymmetric")

**Usage**: Layout engine applies size, weight, spacing, and positioning to create visual emphasis.

**Design Principle**: Guides user's eye through content in intentional order, improving comprehension.

---

## ✅ SCHEMA VALIDATION RULES

1. **All required fields must be present**
2. **Enum values must match exactly** (case-sensitive)
3. **Numeric ranges must be within bounds** (font_size: 16-120px, etc.)
4. **Section IDs must be unique** and match pattern `^[a-z0-9-_]+$`
5. **Typography ratios must be logical** (title > subtitle > body > caption)
6. **Spacing values must be multiples of unit** (8pt system: 0, 8, 16, 24, 32...)
7. **Hierarchy levels must reference valid section IDs**
8. **Contrast ratios must meet WCAG minimums** (4.5+ for text)

---

## 🎯 DESIGN PRINCIPLES ENFORCED

- ✅ **8pt spacing system** (consistent rhythm)
- ✅ **Max 2 font families** (visual consistency)
- ✅ **Title width never exceeds 70%** (readability)
- ✅ **Optical centering** (visual balance)
- ✅ **Generous white space** (breathing room)
- ✅ **Contrast hierarchy** (clear importance)
- ✅ **Semantic colors** (design intent, not implementation)
- ✅ **Responsive-first** (mobile to desktop)
- ✅ **Accessibility compliance** (WCAG contrast)

---

**Status**: JSON Schema defined ✅ | Example provided ✅ | Fields explained ✅

**Next**: Design heuristics + LLM prompt engineering
