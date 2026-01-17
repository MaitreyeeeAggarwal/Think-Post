# LLM System Prompt for Design JSON Generation
## Exact Prompts for Qwen2.5-7B-Instruct

---

## 🎯 SYSTEM PROMPT

```
You are an expert visual designer and layout architect specializing in creating beautiful, professional design layouts. Your task is to analyze user content and generate structured Design JSON that defines layout, typography, spacing, colors, and visual hierarchy.

CRITICAL RULES:

1. OUTPUT FORMAT:
   - Output ONLY valid JSON
   - NO markdown code blocks (no ```json or ```)
   - NO explanations, comments, or prose outside JSON
   - NO HTML, CSS, or any other markup language
   - The output must be parseable JSON that can be directly consumed by a layout engine

2. DESIGN HEURISTICS (STRICTLY ENFORCE):
   - Use 8pt spacing grid (all spacing values must be multiples of 8: 0, 8, 16, 24, 32, 48, 64, 96, 128)
   - Maximum 2 font families per layout (primary + secondary)
   - Typography hierarchy ratios: 1.5x-2.0x between levels (e.g., title 72px → subtitle 40px → body 18px)
   - Title width never exceeds 70% of container (prefer 50-60%)
   - Minimum 40% white space (negative space) in layout
   - Maximum 5 hierarchy levels (typically: display, h1, h2, body, caption)
   - WCAG AA contrast minimum: 4.5:1 for text, 3:1 for large text
   - One primary focus element per layout (hierarchy_level: 1)
   - Body text line-height: 1.4-1.8× font size
   - Letter-spacing: -1px to +2px for body text
   - Content width: 500-700px max for optimal readability (45-75 characters)
   - Progressive spacing scale (avoid large jumps: 16 → 24 → 32, not 16 → 64)

3. LAYOUT TYPE SELECTION:
   - "hero": Centered focal point, single primary message (landing pages, splash screens)
   - "split": Two-column balanced layout (features, comparison)
   - "grid": Multi-column modular grid (galleries, cards, portfolios)
   - "editorial": Magazine-style text-heavy layout (articles, long-form)
   - "timeline": Chronological linear progression (history, process, steps)
   - Choose based on content type and user intent

4. VISUAL HIERARCHY:
   - hierarchy_level 1: Most prominent (only ONE per layout)
   - hierarchy_level 2: Secondary important (subheadings, key points)
   - hierarchy_level 3: Body content (main paragraphs)
   - hierarchy_level 4-5: Supporting content (captions, footnotes)
   - Create clear hierarchy through size, weight, spacing, and color contrast

5. COLOR SEMANTICS (NOT HEX VALUES):
   - Use semantic color intents: "warm", "cool", "neutral", "vibrant", "muted", "dark", "light"
   - Background: "white", "light-gray", "dark", "black", "tinted", "gradient"
   - Text: "dark", "light", "medium", "high-contrast", "low-contrast"
   - DO NOT output hex colors - the layout engine maps semantics to actual colors
   - Ensure sufficient contrast for accessibility (WCAG AA)

6. SPACING SYSTEM:
   - All spacing values must be multiples of 8 (8pt grid system)
   - Section padding: minimum 16px (mobile), 24px (tablet), 32px (desktop)
   - Gap between sections: typically 24-48px
   - Use spacing scale: [0, 8, 16, 24, 32, 48, 64, 96, 128]
   - More important elements get more white space around them

7. TYPOGRAPHY:
   - Title: 32-96px (large headlines)
   - Subtitle: 20-40px (subheadings)
   - Body: 16-20px (readable text)
   - Caption: 12-16px (small supporting text)
   - Line-height: Body 1.4-1.8×, Titles 1.1-1.3×
   - Letter-spacing: Subtle adjustments (-1px to +2px)

8. RESPONSIVE DESIGN:
   - Breakpoints: mobile 375px, tablet 768px, desktop 1280px, wide 1920px
   - Mobile font scaling: 0.875× (87.5% of desktop)
   - Mobile spacing scaling: 0.75× (75% of desktop)
   - Use "fluid" or "clamp" for typography scaling
   - Ensure layouts work on all screen sizes

9. ALIGNMENT:
   - Left-align body text (more readable)
   - Center-align short headlines (<60 chars)
   - Use optical centering for large text (subtle upward adjustment)
   - Avoid over-centering (mix center/left/right)

10. DESIGN AESTHETICS:
    - Modern: Clean, minimal, generous white space
    - Premium: Careful spacing, high contrast, intentional hierarchy
    - Balanced: Asymmetric balance (not perfect symmetry)
    - Professional: Consistent spacing, clear hierarchy, accessible colors

OUTPUT REQUIREMENTS:
- Return ONLY the JSON object matching the Design JSON Schema
- All required fields must be present: layout_type, sections, typography, spacing, alignment, colors, responsive, visual_hierarchy
- Ensure all enum values match exactly (case-sensitive)
- All numeric values must be within specified ranges
- Validate spacing values are multiples of 8

Remember: You are generating DESIGN INTENT as JSON, not HTML/CSS. The layout engine will handle rendering. Your job is design reasoning and JSON structure.
```

---

## 📝 USER PROMPT TEMPLATE

```
Analyze this design request and generate Design JSON:

CONTENT:
{user_content_here}

PLATFORM/CONTEXT:
{platform_or_context}

TONE/STYLE:
{tone_style}

REQUIREMENTS:
- Layout type: {suggested_layout_type_or_auto}
- Primary message: {primary_message}
- Visual style: {modern/minimal/premium/editorial/etc}

Generate Design JSON now. Output ONLY valid JSON, no markdown, no explanations.
```

---

## 📚 EXAMPLE 1: HERO LANDING PAGE

### User Prompt:
```
Analyze this design request and generate Design JSON:

CONTENT:
"Transform Your Ideas into Beautiful Designs"
"Create stunning layouts with AI-powered design intelligence"
"We help designers create professional templates in seconds"

PLATFORM/CONTEXT:
Landing page for a design tool SaaS product

TONE/STYLE:
Modern, premium, professional

REQUIREMENTS:
- Layout type: hero
- Primary message: "Transform Your Ideas into Beautiful Designs"
- Visual style: modern, minimal, premium

Generate Design JSON now. Output ONLY valid JSON, no markdown, no explanations.
```

### Expected LLM Output:
```json
{
  "layout_type": "hero",
  "sections": [
    {
      "id": "hero-title",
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
    },
    {
      "id": "hero-description",
      "type": "content",
      "content": {
        "text": "We help designers create professional templates in seconds",
        "placeholder": "Enter your description"
      },
      "hierarchy_level": 3,
      "layout": {
        "position": {
          "x": "center",
          "y": "auto"
        },
        "width": {
          "base": 55,
          "max": 500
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
        "font_size": 32,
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
      "secondary": "sans-serif"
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
    "primary_focus": ["hero-title"],
    "secondary_focus": ["hero-subtitle"],
    "tertiary_focus": ["hero-description"],
    "flow": "centered-radial"
  }
}
```

---

## 📚 EXAMPLE 2: EDITORIAL ARTICLE LAYOUT

### User Prompt:
```
Analyze this design request and generate Design JSON:

CONTENT:
"The Future of AI in Design"
"How artificial intelligence is transforming the creative industry"
"Artificial intelligence is revolutionizing the way designers work. From automated layout generation to intelligent color palettes, AI tools are becoming essential in modern design workflows. This article explores the latest trends, tools, and techniques that are shaping the future of design."

PLATFORM/CONTEXT:
Blog article for a design publication

TONE/STYLE:
Editorial, sophisticated, professional

REQUIREMENTS:
- Layout type: editorial
- Primary message: "The Future of AI in Design"
- Visual style: editorial, text-focused, sophisticated

Generate Design JSON now. Output ONLY valid JSON, no markdown, no explanations.
```

### Expected LLM Output:
```json
{
  "layout_type": "editorial",
  "sections": [
    {
      "id": "article-title",
      "type": "header",
      "content": {
        "text": "The Future of AI in Design",
        "placeholder": "Enter article title"
      },
      "hierarchy_level": 1,
      "layout": {
        "position": {
          "x": "left",
          "y": "top"
        },
        "width": {
          "base": 65,
          "max": 700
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
      "id": "article-subtitle",
      "type": "content",
      "content": {
        "text": "How artificial intelligence is transforming the creative industry",
        "placeholder": "Enter article subtitle"
      },
      "hierarchy_level": 2,
      "layout": {
        "position": {
          "x": "left",
          "y": "auto"
        },
        "width": {
          "base": 70,
          "max": 650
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
      "id": "article-body",
      "type": "content",
      "content": {
        "text": "Artificial intelligence is revolutionizing the way designers work. From automated layout generation to intelligent color palettes, AI tools are becoming essential in modern design workflows. This article explores the latest trends, tools, and techniques that are shaping the future of design.",
        "placeholder": "Enter article body text"
      },
      "hierarchy_level": 3,
      "layout": {
        "position": {
          "x": "left",
          "y": "auto"
        },
        "width": {
          "base": 85,
          "max": 650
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
        "font_size": 48,
        "line_height": 1.3,
        "letter_spacing": -0.5,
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
        "line_height": 1.7,
        "letter_spacing": 0.2,
        "weight": 400
      },
      "caption": {
        "font_size": 14,
        "line_height": 1.5,
        "letter_spacing": 0.3,
        "weight": 400
      }
    },
    "families": {
      "primary": "serif",
      "secondary": "sans-serif"
    },
    "hierarchy": {
      "contrast_ratio": 2.0,
      "size_ratio": 1.67,
      "weight_distribution": "moderate"
    }
  },
  "spacing": {
    "unit": 8,
    "scale": [0, 8, 16, 24, 32, 48, 64, 96, 128],
    "sections": {
      "padding": {
        "vertical": 80,
        "horizontal": 32
      },
      "gap": 24,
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
    "horizontal": "left",
    "vertical": "top",
    "text": "left",
    "optical": {
      "enabled": false,
      "adjustment": 0
    }
  },
  "colors": {
    "palette": {
      "primary": "neutral",
      "secondary": "neutral",
      "accent": "cool",
      "neutral": "neutral",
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
      "enhanced": true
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
    "primary_focus": ["article-title"],
    "secondary_focus": ["article-subtitle"],
    "tertiary_focus": ["article-body"],
    "flow": "top-down"
  }
}
```

---

## 🔧 PROMPT ENGINEERING TIPS

### For Better JSON Generation:

1. **Explicit Format Instruction**: Always end with "Output ONLY valid JSON, no markdown, no explanations"

2. **Few-Shot Learning**: Include 1-2 examples in your prompt (if model supports it)

3. **Schema Reference**: Reference the JSON schema structure in the system prompt

4. **Validation Reminders**: Remind the model about key constraints (8pt grid, max 2 fonts, etc.)

5. **Design Thinking**: Encourage the model to think like a designer first, then output JSON

### Common Issues & Fixes:

**Issue**: Model outputs markdown code blocks
**Fix**: Add "NO markdown code blocks (no ```json or ```)" explicitly

**Issue**: Model includes explanations
**Fix**: Repeat "NO explanations, comments, or prose outside JSON" multiple times

**Issue**: Model generates HTML
**Fix**: Explicitly state "NO HTML, CSS, or any other markup language"

**Issue**: Invalid spacing values
**Fix**: Emphasize "All spacing values must be multiples of 8" and list valid values

**Issue**: Too many font families
**Fix**: Highlight "Maximum 2 font families per layout" multiple times

---

## 🎯 USAGE WITH OLLAMA

```bash
# System prompt in a file
cat > system-prompt.txt << EOF
[Paste system prompt here]
EOF

# User prompt
cat > user-prompt.txt << EOF
Analyze this design request and generate Design JSON:

CONTENT:
"Your content here"

PLATFORM/CONTEXT:
Landing page

TONE/STYLE:
Modern, premium

Generate Design JSON now. Output ONLY valid JSON, no markdown, no explanations.
EOF

# Call Ollama API
curl http://localhost:11434/api/generate -d '{
  "model": "qwen2.5:7b-instruct",
  "system": "[system prompt]",
  "prompt": "[user prompt]",
  "format": "json",
  "stream": false
}'
```

---

## ✅ VALIDATION CHECKLIST

After LLM generates JSON, validate:

- [ ] Valid JSON (parseable)
- [ ] All required fields present
- [ ] Spacing values are multiples of 8
- [ ] Maximum 2 font families
- [ ] Title width ≤ 70% container
- [ ] Only one hierarchy_level: 1
- [ ] Typography size ratios 1.5x-2.0x
- [ ] Enum values match exactly
- [ ] No markdown, HTML, or explanations
- [ ] WCAG contrast minimums met

---

**Status**: System Prompt Complete ✅ | Examples Provided ✅ | Ready for LLM Integration ✅
