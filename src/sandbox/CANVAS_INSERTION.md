# Canvas Insertion Documentation

## Overview

The canvas insertion system inserts Think Post templates into the Adobe Express canvas using the document sandbox APIs. All text elements are fully editable after insertion.

## Architecture

```
UI Component (App.tsx)
    ↓
Calls sandboxProxy.insertTemplate(template)
    ↓
Document Sandbox (code.ts)
    ↓
insertTemplateIntoCanvas() helper
    ↓
Creates text nodes with styles
    ↓
Inserts into canvas
```

## Key Features

### 1. Text Element Creation
- Uses `editor.createText()` to create text nodes
- Sets layout mode (auto-height for wrapping text)
- Positions elements using `setPositionInParent()`

### 2. Styling Application
- **Fonts**: Looks up available fonts by PostScript name
- **Colors**: Converts hex colors to Adobe Express Color format
- **Typography**: Applies font size, weight, and line spacing
- **Alignment**: Sets text alignment (left, center, right, justify)

### 3. Error Handling
- Graceful fallback if fonts are unavailable
- Continues insertion even if individual elements fail
- Returns success status and error messages

### 4. Async Operations
- Uses `editor.queueAsyncEdit()` for async font lookups
- Properly handles Promise-based font API calls
- Maintains document edit context

## Usage Example

```typescript
// In App.tsx
const handleInsertToCanvas = async () => {
    if (!template || !sandboxProxy) return;
    
    setInserting(true);
    try {
        const result = await sandboxProxy.insertTemplate(template);
        if (result.success) {
            console.log(`Inserted ${result.insertedElements} elements`);
        } else {
            setError(result.error);
        }
    } catch (err) {
        setError(err.message);
    } finally {
        setInserting(false);
    }
};
```

## Insertion Process

1. **Layout Selection**: Gets layout definition based on `layoutId`
2. **Color Palette**: Gets color palette based on `paletteId`
3. **For Each Region**:
   - Extract content (heading, subheading, body, footer)
   - Create text node with content
   - Set layout and position
   - Look up and apply font
   - Apply colors and typography
   - Add to insertion parent
4. **Background**: Optionally sets artboard background color

## Font Lookup Strategy

1. Try PostScript name mappings (e.g., "Inter" → "Inter-Regular")
2. Try common system fonts as fallback
3. If no font found, use default (text still inserted with other styles)

## Color Conversion

Hex colors (e.g., "#FF6B35") are converted to Adobe Express Color format:
```typescript
{ red: 1.0, green: 0.42, blue: 0.21, alpha: 1.0 }
```

## Text Alignment Mapping

- `left` → `TextAlignment.left` (1)
- `center` → `TextAlignment.center` (3)
- `right` → `TextAlignment.right` (2)
- `justify` → `TextAlignment.justifyLeft` (4)

## Editable Elements

All inserted text elements are **fully editable** in Adobe Express:
- Users can select and edit text content
- Font, size, and color can be modified
- Position can be adjusted
- All standard Adobe Express text editing features work

## Error Recovery

- If font lookup fails → Uses default font, continues
- If color conversion fails → Uses fallback color, continues
- If single element fails → Logs error, continues with other elements
- If entire insertion fails → Returns error, no partial insertion

## Limitations

- Font availability depends on user's Adobe Express subscription
- Some premium fonts may not be available
- Background color setting may fail if artboard doesn't support it
- Complex layouts with overlapping regions may need adjustment
