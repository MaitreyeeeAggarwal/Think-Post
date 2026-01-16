# Template Rendering System Documentation

## Overview

The Think Post template rendering system is a **deterministic** system that converts AI-generated template specifications into visual designs. **No AI is used in the rendering process** - it's purely rule-based and predictable.

## Architecture

```
AI Output (Template Schema)
    ↓
Layout Selection (Predefined)
    ↓
Font Mapping (Predefined)
    ↓
Color Palette Mapping (Predefined)
    ↓
Rendered Template (Deterministic)
```

## Components

### 1. Template Schema

The input schema defines what needs to be rendered:

```typescript
{
    layoutId: "centered-hero",
    content: {
        heading: "Hello World",
        subheading: "Welcome",
        body: "Content here",
        footer: "Footer text"
    },
    typography: {
        fontFamily: "sans-serif-modern",
        fontWeight: "bold",
        spacing: "comfortable"
    },
    color: {
        paletteId: "vibrant-energy"
    }
}
```

### 2. Layout Definitions

Predefined layouts stored in `layouts.ts`:

- **centered-hero**: Centered layout, large heading
- **split-content**: Two-column split
- **stacked-modern**: Vertical stack
- **minimal-header**: Small header, large body
- **card-style**: Contained card
- **banner-style**: Wide banner with overlay

Each layout defines:
- Region positions (x, y, width, height)
- Font sizes per region
- Text alignment
- Maximum lines per region

### 3. Font Mapping

Maps AI typography output to CSS fonts:

```typescript
"sans-serif-modern" → "Inter, -apple-system, BlinkMacSystemFont, ..."
"serif-elegant" → "Playfair Display, Georgia, ..."
"display-bold" → "Montserrat, Impact, ..."
```

Font weights mapped:
- `light` → 300
- `regular` → 400
- `medium` → 500
- `semibold` → 600
- `bold` → 700

Spacing multipliers:
- `compact` → 0.8x
- `comfortable` → 1.0x
- `spacious` → 1.3x

### 4. Color Palettes

Predefined color palettes stored in `color-palettes.ts`:

- **vibrant-energy**: Bright oranges, reds, yellows
- **calm-professional**: Blues, grays
- **warm-friendly**: Oranges, pinks, beiges
- **bold-modern**: Black, white, red accents
- **soft-pastel**: Soft pinks, purples, yellows
- **earthy-natural**: Greens, browns
- **elegant-minimal**: Grays, whites
- **playful-bright**: Bright pinks, purples, greens
- **corporate-formal**: Navy blues
- **creative-artistic**: Purples, pinks, ambers

Each palette provides:
- `primary`: Main brand color
- `secondary`: Supporting color
- `accent`: Highlight color
- `background`: Background color
- `text`: Primary text color
- `textSecondary`: Secondary text color

## Rendering Logic

### Step 1: Layout Selection
```typescript
const layout = getLayoutDefinition(schema.layoutId);
```
Selects predefined layout structure based on AI's `layoutId`.

### Step 2: Color Palette Selection
```typescript
const palette = getColorPalette(schema.color.paletteId);
```
Selects predefined color palette based on AI's `paletteId`.

### Step 3: Font Mapping
```typescript
const fontFamily = getFontFamily(schema.typography.fontFamily);
const fontWeight = getFontWeight(schema.typography.fontWeight);
const spacingMultiplier = getSpacingMultiplier(schema.typography.spacing);
```
Maps AI typography output to CSS values.

### Step 4: Region Rendering
For each region in the layout:
1. Extract content from schema (heading, subheading, body, footer)
2. Apply spacing multiplier to font sizes
3. Assign text colors based on region type
4. Truncate content if it exceeds max lines

### Step 5: Output Generation
Generates:
- **CSS**: Stylesheet with absolute positioning
- **HTML**: DOM structure with content
- **RenderedTemplate**: Complete renderable object

## Example Rendering Flow

**Input (from AI):**
```json
{
    "layoutId": "centered-hero",
    "content": {
        "heading": "New Product Launch",
        "body": "Check it out!"
    },
    "typography": {
        "fontFamily": "display-bold",
        "fontWeight": "bold",
        "spacing": "comfortable"
    },
    "color": {
        "paletteId": "vibrant-energy"
    }
}
```

**Processing:**
1. Select "centered-hero" layout → Get region definitions
2. Map "display-bold" → "Montserrat, Impact, ..."
3. Map "bold" → 700
4. Map "comfortable" → 1.0x spacing
5. Map "vibrant-energy" → Orange/red/yellow colors
6. Position "New Product Launch" in heading region
7. Position "Check it out!" in body region

**Output (RenderedTemplate):**
- Absolute positioned regions
- Computed font sizes and colors
- Ready for canvas rendering

## Benefits

1. **Deterministic**: Same input always produces same output
2. **Fast**: No AI calls during rendering
3. **Predictable**: Easy to debug and test
4. **Extensible**: Add new layouts/palettes easily
5. **Consistent**: All templates follow same rendering rules

## Extending the System

### Adding a New Layout

1. Define layout in `layouts.ts`:
```typescript
"my-new-layout": {
    id: "my-new-layout",
    name: "My New Layout",
    structure: { ... }
}
```

2. Layout is automatically available for rendering

### Adding a New Color Palette

1. Define palette in `color-palettes.ts`:
```typescript
"my-palette": {
    paletteId: "my-palette",
    colors: { ... }
}
```

2. Palette is automatically available for rendering

### Adding a New Font

1. Define mapping in `font-mapping.ts`:
```typescript
"my-font": {
    fontFamily: "my-font",
    cssFontFamily: "My Font, ...",
    fallback: [...]
}
```

2. Font is automatically available for rendering

## Usage

```typescript
import { renderTemplate } from './template-renderer';
import { TemplateSchema } from './template-renderer.types';

const schema: TemplateSchema = {
    layoutId: "centered-hero",
    content: { ... },
    typography: { ... },
    color: { ... }
};

const rendered = renderTemplate(schema);
if (rendered) {
    // Use rendered template for canvas rendering
    const css = generateTemplateCSS(rendered);
    const html = generateTemplateHTML(rendered);
}
```
