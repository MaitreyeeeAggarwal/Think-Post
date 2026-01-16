# Think Post AI Processing Pipeline Design

## Overview

The Think Post pipeline processes raw user input through 4 sequential AI stages to generate a complete design specification. Each stage produces strict JSON output with no markdown or explanations.

## Pipeline Architecture

```
Raw User Text
    ↓
[Stage 1] Content Structuring AI
    ↓
Structured Content (heading, subheading, body, footer)
    ↓
[Stage 2] Typography AI ──┐
    ↓                       │
Typography Spec             │
    ↓                       │
[Stage 3] Layout AI ────────┼─── Uses Structured Content
    ↓                       │
Layout ID                   │
    ↓                       │
[Stage 4] Color AI ─────────┘
    ↓
Palette ID
    ↓
Complete Design Specification
```

## Stage Details

### Stage 1: Content Structuring
**Input**: Raw user text (string)  
**Output**: `ContentStructuringOutput`
```json
{
  "heading": "string",
  "subheading": "string",
  "body": "string",
  "footer": "string"
}
```
**Purpose**: Extracts and organizes content into structured components

### Stage 2: Typography
**Input**: Structured content + platform  
**Output**: `TypographyOutput`
```json
{
  "fontFamily": "sans-serif-modern" | "sans-serif-classic" | "serif-elegant" | ...,
  "fontWeight": "light" | "regular" | "medium" | "semibold" | "bold",
  "spacing": "compact" | "comfortable" | "spacious"
}
```
**Purpose**: Selects typography that matches content style and platform

### Stage 3: Layout
**Input**: Content type + structured content flags  
**Output**: `LayoutOutput`
```json
{
  "layoutId": "centered-hero" | "split-content" | "stacked-modern" | ...
}
```
**Purpose**: Chooses the most appropriate layout template

### Stage 4: Color
**Input**: Tone + platform  
**Output**: `ColorOutput`
```json
{
  "paletteId": "vibrant-energy" | "calm-professional" | "warm-friendly" | ...
}
```
**Purpose**: Selects color palette matching tone and platform

## Error Handling Strategy

### 1. JSON Extraction
- Removes markdown code blocks (```json, ```)
- Extracts JSON object from mixed text responses
- Handles whitespace and formatting issues

### 2. Validation
- Type checking for all required fields
- Enum validation for constrained values
- Default value assignment for invalid options

### 3. Fallback Values
Each stage has safe fallback defaults:
- **Content Structuring**: Empty strings (or raw text as body)
- **Typography**: `sans-serif-modern`, `regular`, `comfortable`
- **Layout**: `stacked-modern`
- **Color**: `calm-professional`

### 4. Retry Logic
- 2 retry attempts with exponential backoff
- Falls back to default values if all retries fail
- Pipeline continues even if individual stages fail

### 5. Error Types
- `PipelineError`: Custom error with stage context and fallback data
- Preserves original error for debugging
- Allows graceful degradation

## Prompt Design Features

### Strict JSON Enforcement
- Explicit instructions: "Output ONLY valid JSON"
- No markdown, no explanations, no code blocks
- Clear structure requirements

### Constrained Options
- All enums explicitly listed in prompts
- AI must choose from predefined options
- Prevents invalid outputs

### Context Awareness
- Platform-specific guidance (Instagram, LinkedIn, etc.)
- Tone-based selection logic
- Content type considerations

## Usage Example

```typescript
import { PipelineService } from './pipeline.service';
import { GeminiService } from '../gemini.service';

const geminiService = new GeminiService(apiKey);
const pipeline = new PipelineService(geminiService);

const result = await pipeline.processPipeline(
    "Check out our new product launch!",
    "instagram",
    "energetic",
    "promotion"
);

// Result contains:
// - content: { heading, subheading, body, footer }
// - typography: { fontFamily, fontWeight, spacing }
// - layout: { layoutId }
// - color: { paletteId }
```

## Output Schema

Complete pipeline output structure:
```typescript
interface PipelineOutput {
    content: ContentStructuringOutput;
    typography: TypographyOutput;
    layout: LayoutOutput;
    color: ColorOutput;
}
```

## Benefits

1. **Reliability**: Fallback values ensure pipeline never fails completely
2. **Consistency**: Strict JSON schemas prevent malformed outputs
3. **Maintainability**: Clear separation of concerns per stage
4. **Extensibility**: Easy to add new options or stages
5. **Debugging**: Comprehensive error context and logging
