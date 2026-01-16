# API Request/Response Examples

## Example Request

### POST `/api/generate-template`

**cURL:**
```bash
curl -X POST http://localhost:3001/api/generate-template \
  -H "Content-Type: application/json" \
  -d '{
    "rawText": "Check out our amazing new product launch! Available now with special early bird pricing.",
    "platform": "instagram",
    "tone": "energetic",
    "contentType": "promotion"
  }'
```

**JavaScript (fetch):**
```javascript
const response = await fetch("http://localhost:3001/api/generate-template", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    rawText: "Check out our amazing new product launch! Available now with special early bird pricing.",
    platform: "instagram",
    tone: "energetic",
    contentType: "promotion"
  })
});

const data = await response.json();
console.log(data);
```

**Request Body Schema:**
```typescript
{
  rawText: string;           // Required: User's raw input text
  platform?: "instagram" | "linkedin" | "twitter" | "facebook" | "general";  // Optional
  tone?: "professional" | "energetic" | "friendly" | ...;  // Optional
  contentType?: "announcement" | "promotion" | "article" | ...;  // Optional
}
```

## Example Response

### Success Response (200 OK)

```json
{
  "success": true,
  "template": {
    "content": {
      "heading": "Amazing New Product Launch",
      "subheading": "Special Early Bird Pricing Available Now",
      "body": "Check out our amazing new product launch! Available now with special early bird pricing.",
      "footer": "Limited time offer"
    },
    "typography": {
      "fontFamily": "display-bold",
      "fontWeight": "bold",
      "spacing": "compact"
    },
    "layout": {
      "layoutId": "banner-style"
    },
    "color": {
      "paletteId": "vibrant-energy"
    }
  },
  "metadata": {
    "processingTimeMs": 2341,
    "platform": "instagram",
    "tone": "energetic",
    "contentType": "promotion"
  }
}
```

### Error Responses

**400 Bad Request - Missing rawText:**
```json
{
  "error": "Invalid request",
  "message": "rawText is required and must be a non-empty string"
}
```

**400 Bad Request - Invalid Platform:**
```json
{
  "error": "Invalid request",
  "message": "platform must be one of: instagram, linkedin, twitter, facebook, general"
}
```

**429 Too Many Requests - Rate Limit:**
```json
{
  "error": "Rate limit exceeded",
  "message": "AI service quota exceeded. Please try again later."
}
```

**500 Internal Server Error:**
```json
{
  "error": "Internal server error",
  "message": "Failed to generate template"
}
```

**500 Configuration Error:**
```json
{
  "error": "Configuration error",
  "message": "Gemini API key is not configured correctly"
}
```

## Minimal Request Example

You can send just the required `rawText` field:

```json
{
  "rawText": "Simple text input"
}
```

The server will use defaults:
- `platform`: "general"
- `tone`: "professional"
- `contentType`: "general"

## Response Structure

The `template` object contains all 4 pipeline stages:

1. **content**: Structured content components
   - `heading`: Main title (string)
   - `subheading`: Supporting subtitle (string)
   - `body`: Main content text (string, preserves line breaks as `\n`)
   - `footer`: Footer text (string)

2. **typography**: Typography specifications
   - `fontFamily`: One of 7 predefined font families
   - `fontWeight`: One of 5 weight options
   - `spacing`: One of 3 spacing options

3. **layout**: Layout selection
   - `layoutId`: One of 8 predefined layout templates

4. **color**: Color palette
   - `paletteId`: One of 10 predefined color palettes

## Processing Flow

1. Request received → Validates `rawText`
2. Stage 1: Content Structuring → Validates JSON → Continues
3. Stage 2: Typography → Validates JSON → Continues
4. Stage 3: Layout → Validates JSON → Continues
5. Stage 4: Color → Validates JSON → Returns complete template

If any stage fails validation, fallback values are used and processing continues.
