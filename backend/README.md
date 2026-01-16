# Think Post Backend API

Node.js Express backend for the Think Post Adobe Express Add-on. Handles AI processing using Gemini 1.5 Flash API.

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your Gemini API key:
   ```
   GEMINI_API_KEY=your_api_key_here
   ```

3. **Get Gemini API Key:**
   - Visit: https://makersuite.google.com/app/apikey
   - Create a new API key
   - Copy it to your `.env` file

## Running

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm run build
npm start
```

## API Endpoints

### POST `/api/generate-template`

Generates a complete design template using a 4-stage AI pipeline.

**Request Body:**
```json
{
  "rawText": "Your content here",
  "platform": "instagram",  // optional
  "tone": "energetic",      // optional
  "contentType": "promotion" // optional
}
```

**Response:**
```json
{
  "success": true,
  "template": {
    "content": {
      "heading": "...",
      "subheading": "...",
      "body": "...",
      "footer": "..."
    },
    "typography": {
      "fontFamily": "sans-serif-modern",
      "fontWeight": "bold",
      "spacing": "comfortable"
    },
    "layout": {
      "layoutId": "centered-hero"
    },
    "color": {
      "paletteId": "vibrant-energy"
    }
  },
  "metadata": {
    "processingTimeMs": 1234,
    "platform": "instagram",
    "tone": "energetic",
    "contentType": "promotion"
  }
}
```

## Security

- ✅ API key stored in environment variables (never exposed)
- ✅ CORS configured for localhost development
- ✅ No frontend AI calls (all AI processing server-side)
- ✅ Request validation and error handling
- ✅ Rate limiting ready (can be added)

## Pipeline Stages

1. **Content Structuring**: Extracts heading, subheading, body, footer
2. **Typography**: Selects font family, weight, spacing
3. **Layout**: Chooses layout template
4. **Color**: Selects color palette

Each stage validates JSON output before continuing to the next stage.
