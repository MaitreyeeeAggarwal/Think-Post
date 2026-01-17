# Layout Engine
## Rule-Based JSON → HTML/CSS Renderer

Converts Design JSON Schema into beautiful, responsive HTML + CSS using CSS Grid and Flexbox.

---

## 📁 Folder Structure

```
layout-engine/
├── src/
│   ├── renderer.js          # Main renderer entry point
│   ├── html-generator.js    # HTML DOM generation
│   ├── css-generator.js     # CSS generation from JSON
│   ├── color-mapper.js      # Semantic colors → hex colors
│   ├── layout-calculator.js # Grid/Flexbox calculations
│   └── heuristics.js        # Design heuristics enforcement
├── examples/
│   ├── hero-layout.json     # Example JSON input
│   └── output.html          # Generated HTML output
├── test/
│   └── renderer.test.js     # Test suite
└── package.json
```

---

## 🚀 Usage

```javascript
const { renderLayout } = require('./src/renderer');

const designJSON = {
  layout_type: "hero",
  sections: [...],
  typography: {...},
  spacing: {...},
  // ... full JSON schema
};

const { html, css } = renderLayout(designJSON);
// Returns: { html: "<html>...</html>", css: "<style>...</style>" }
```

---

## ✨ Features

- ✅ Converts JSON Schema → HTML + CSS
- ✅ CSS Grid + Flexbox layouts
- ✅ Responsive (mobile-first)
- ✅ Semantic color mapping
- ✅ Design heuristics enforcement
- ✅ WCAG accessibility compliance
- ✅ Modern, minimal aesthetic
