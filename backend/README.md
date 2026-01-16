# Think Post Backend - AI-Powered Copy Generation

## Overview

This backend server provides AI-powered copy generation for the Adobe Express Think Post add-on. It supports both OpenAI API integration and a deterministic fallback system.

## Features

- ✅ **OpenAI Integration**: Uses GPT-4o-mini for high-quality copy generation
- ✅ **Deterministic Fallback**: Works without OpenAI API key using rule-based text rewriting
- ✅ **Generate Mode**: Creates initial version of structured marketing copy
- ✅ **Rethink Mode**: Generates fresh variations with different phrasing
- ✅ **Platform Adaptation**: Tailors content for Instagram, LinkedIn, Twitter, Facebook, etc.
- ✅ **Tone Matching**: Supports professional, casual, bold, friendly, and more tones

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create or update `backend/.env`:

```env
PORT=3001
OPENAI_API_KEY=your-openai-api-key-here
```

**Note**: If `OPENAI_API_KEY` is not set, the server will use the deterministic fallback automatically.

### 3. Start the Server

```bash
npm start
```

Or for development with auto-restart:
```bash
npm run dev
```

The server will start on `http://localhost:3001`

## API Endpoints

### `POST /generate`

Simple endpoint that returns structured copy.

**Request:**
```json
{
  "rawText": "User's raw thoughts or draft content",
  "platform": "instagram" | "linkedin" | "twitter" | "facebook" | "general",
  "tone": "professional" | "casual" | "bold" | "friendly" | ...,
  "mode": "generate" | "rethink"
}
```

**Response:**
```json
{
  "heading": "Generated heading text",
  "subheading": "Generated subheading text",
  "body": "Generated body text"
}
```

### `POST /api/generate-template`

Full API endpoint that returns complete template structure.

**Request:** Same as `/generate`

**Response:**
```json
{
  "success": true,
  "template": {
    "content": {
      "heading": "...",
      "subheading": "...",
      "body": "...",
      "footer": ""
    },
    "typography": {...},
    "layout": {...},
    "color": {...}
  },
  "metadata": {
    "processingTimeMs": 1234,
    "platform": "instagram",
    "tone": "professional",
    "contentType": "general",
    "mode": "generate",
    "source": "openai" | "fallback"
  }
}
```

## OpenAI Prompt Design

The system uses a carefully crafted prompt that:

1. **Analyzes Intent**: First understands the user's core message
2. **Platform Adaptation**: Adjusts format, length, and style per platform
3. **Tone Matching**: Ensures exact tone matching (professional, casual, etc.)
4. **Structure Enforcement**: Creates concise headings, informative subheadings, and engaging body text
5. **Variation Support**: In "rethink" mode, varies phrasing while preserving meaning

**Key Prompt Features:**
- Structured JSON output format
- Temperature control (0.7 for generate, 0.8 for rethink)
- Platform-specific constraints (character limits, style guidelines)
- Tone-specific instructions

## Fallback System

When OpenAI is unavailable, the system uses deterministic text rewriting that:

- Extracts key phrases and sentences from input
- Applies platform-specific length constraints
- Applies tone-specific prefixes and formatting
- Provides basic variation for "rethink" mode

While less sophisticated than AI, it ensures the add-on works reliably without external dependencies.

## Troubleshooting

### Server won't start
- Check if port 3001 is available: `Get-NetTCPConnection -LocalPort 3001`
- Verify `.env` file exists in `backend/` directory

### OpenAI errors
- Verify API key is correct in `.env`
- Check API key has sufficient credits
- Server will automatically fall back to deterministic mode if OpenAI fails

### CORS errors
- Server is configured for CORS from all origins
- If issues persist, check browser console for specific error messages

## Development

### Logging

The server provides detailed console logging:
- Request/response logging
- OpenAI vs fallback usage
- Processing time metrics
- Error details

### Testing

Test the endpoints using curl or Postman:

```bash
curl -X POST http://localhost:3001/generate \
  -H "Content-Type: application/json" \
  -d '{
    "rawText": "I want to announce our new product launch",
    "platform": "instagram",
    "tone": "energetic",
    "mode": "generate"
  }'
```

## License

MIT
