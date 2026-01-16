# AI Pipeline Prompts

This directory contains the exact prompt strings for each stage of the Think Post AI processing pipeline.

## Prompt Design Principles

1. **Strict JSON Output**: All prompts explicitly require JSON-only output with no markdown, explanations, or code blocks
2. **Clear Constraints**: Each prompt lists exact available options to prevent invalid outputs
3. **Error Prevention**: Prompts include validation rules and fallback instructions
4. **Context-Aware**: Prompts consider platform, tone, and content type for better results

## Pipeline Stages

### Stage 1: Content Structuring (`content-structuring.prompt.ts`)
- **Input**: Raw user text
- **Output**: Structured JSON with heading, subheading, body, footer
- **Purpose**: Extract and organize content components from unstructured input

### Stage 2: Typography (`typography.prompt.ts`)
- **Input**: Structured content + platform
- **Output**: JSON with fontFamily, fontWeight, spacing
- **Purpose**: Select appropriate typography based on content and platform

### Stage 3: Layout (`layout.prompt.ts`)
- **Input**: Content type + structured content flags
- **Output**: JSON with layoutId
- **Purpose**: Select the most appropriate layout template

### Stage 4: Color (`color.prompt.ts`)
- **Input**: Tone + platform
- **Output**: JSON with paletteId
- **Purpose**: Select color palette matching tone and platform

## Usage

Each prompt file exports:
- A constant with the prompt template
- A builder function that replaces placeholders with actual values

Example:
```typescript
import { buildContentStructuringPrompt } from './content-structuring.prompt';

const prompt = buildContentStructuringPrompt("User's raw text here");
// Send to Gemini API
```

## JSON Schema Validation

All outputs are validated against strict JSON schemas defined in `../../types/pipeline.types.ts`. Invalid outputs trigger fallback values to ensure pipeline continuity.
