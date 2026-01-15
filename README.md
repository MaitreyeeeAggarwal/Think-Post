# PostCraft AI Backend

Backend service for PostCraft AI Adobe Express Add-on. Generates structured design data from raw user content.

## Features

- RESTful API with Express.js
- Structured JSON responses
- Content analysis and template generation
- Platform-specific formatting (Instagram, LinkedIn, Twitter)
- Tone-aware content generation (Professional, Casual, Creative)
- Brand-safe, enterprise-quality output

## Installation

```bash
npm install
```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
PORT=3000
NODE_ENV=development
```

## Running the Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

## API Endpoints

### POST /generate-template

Generate structured design data from raw content.

**Request Body:**
```json
{
  "rawText": "I'm really excited to share something that happened at work today...",
  "platform": "linkedin",
  "tone": "professional"
}
```

**Response:**
```json
{
  "headline": "Development: Key Update",
  "subheading": "Updates regarding development and work",
  "body": "We're sharing updates about development and work. This development represents progress in our approach and requires careful consideration.",
  "cta": "Share your observations on this development",
  "hashtags": ["#CareerGrowth", "#ProfessionalDevelopment", "#Announcement", "#Important"],
  "templateStyle": "professional-neutral",
  "recommendedSize": "1200x627"
}
```

**Error Responses:**

- `400` - Validation error (missing or invalid fields)
- `500` - Internal server error

## Supported Platforms

- `instagram`
- `linkedin`
- `twitter`

## Supported Tones

- `professional`
- `casual`
- `creative`

## License

ISC
