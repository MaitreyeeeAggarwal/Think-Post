# Think Post - Adobe Express Add-on

AI-powered content generation add-on for Adobe Express that helps users refine and optimize their social media posts and marketing content.

---

## 🏗️ Architecture

- **Frontend**: React + TypeScript + Adobe CCWeb Add-on SDK (Webpack)
- **Backend**: Node.js + Express API
- **Deployment**:
  - Frontend: [Vercel](https://vercel.com) (Static hosting)
  - Backend: [Render](https://render.com) (Web service)

---

## 📋 Prerequisites

- **Node.js 18+**
- **npm** or **yarn**
- Git repository
- API Keys:
  - Google Gemini API key (required)
  - OpenAI API key (optional, for enhanced features)

---

## 🚀 Quick Start (Local Development)

### 1. Clone Repository

```bash
git clone <your-repo-url>
cd express-addon-example
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create .env file (see Environment Variables section below)
cp .env.example .env
# Edit .env with your API keys

# Start backend server
npm start
```

Backend runs on `http://localhost:3001`

### 3. Frontend Setup

```bash
cd addon

# Install dependencies
npm install

# Create .env file (optional for local dev)
# export VITE_API_URL=http://localhost:3001

# Start development server
npm start
```

Frontend dev server runs on `http://localhost:8080`

### 4. Test in Adobe Express

1. Build the frontend:
   ```bash
   cd addon
   npm run build
   ```

2. Open Adobe Express
3. Create a new design
4. Go to **Add-ons** → **Manage Add-ons**
5. Click **"Install Custom Add-on"**
6. Enter path: `file:///path/to/addon/dist/manifest.json`

---

## 🌍 Environment Variables

### Backend (`backend/.env`)

Create `backend/.env` with:

```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:8080
GEMINI_API_KEY=your-gemini-api-key
OPENAI_API_KEY=your-openai-api-key (optional)
```

**Required**:
- `GEMINI_API_KEY`: Google Gemini API key for AI template generation

**Optional**:
- `OPENAI_API_KEY`: OpenAI API key for enhanced copy generation
- `FRONTEND_URL`: Frontend URL for CORS (defaults to localhost in dev)

### Frontend (`addon/.env`)

Create `addon/.env` with:

```env
VITE_API_URL=http://localhost:3001
VITE_ADDON_URL=http://localhost:8080
```

**For Production**: These are set in Vercel environment variables (see Deployment Guide)

---

## 📦 Project Structure

```
express-addon-example/
├── backend/                 # Express API server
│   ├── src/                # TypeScript source
│   ├── server.js           # Main server entry (JavaScript)
│   ├── package.json
│   └── .env.example
├── addon/                  # Adobe Express add-on frontend
│   ├── src/
│   │   ├── ui/            # React UI components
│   │   ├── sandbox/       # Document sandbox code
│   │   └── manifest.json  # Add-on manifest
│   ├── dist/              # Build output (generated)
│   ├── package.json
│   └── webpack.config.js
├── render.yaml            # Render deployment config
├── vercel.json            # Vercel deployment config
├── DEPLOYMENT.md          # Detailed deployment guide
└── README.md              # This file
```

---

## 🔧 Development Scripts

### Backend

```bash
cd backend

npm start          # Start server (production mode)
npm run dev        # Start server (development mode)
npm run build      # Build TypeScript (if using TS)
npm run clean      # Clean dist folder
```

### Frontend

```bash
cd addon

npm start          # Start dev server with hot reload
npm run build      # Build for production
npm run clean      # Clean dist folder
npm run package    # Package add-on for distribution
```

---

## 🌐 Production Deployment

See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for detailed instructions on:

- Deploying backend to Render
- Deploying frontend to Vercel
- Configuring environment variables
- Updating Adobe Express manifest
- Testing in production
- Submitting to Adobe Express Add-ons directory

### Quick Deployment Summary

1. **Deploy Backend (Render)**:
   - Connect Git repo to Render
   - Set environment variables (GEMINI_API_KEY, FRONTEND_URL)
   - Deploy → Get backend URL: `https://your-backend.onrender.com`

2. **Deploy Frontend (Vercel)**:
   - Connect Git repo to Vercel
   - Set environment variables (VITE_API_URL, VITE_ADDON_URL)
   - Deploy → Get frontend URL: `https://your-addon.vercel.app`

3. **Update CORS**:
   - Update `FRONTEND_URL` in Render with your Vercel URL
   - Restart Render service

4. **Test Add-on**:
   - Load manifest from `https://your-addon.vercel.app/manifest.json` in Adobe Express

---

## 🧪 Testing

### Test Backend API

```bash
# Health check
curl http://localhost:3001/health

# Test generate endpoint
curl -X POST http://localhost:3001/generate \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Test content"}'
```

### Test Frontend Build

```bash
cd addon
npm run build

# Verify dist folder contains:
# - index.html
# - index.js
# - manifest.json
# - assets/
```

---

## 📚 API Endpoints

### `GET /health`

Health check endpoint.

**Response**:
```json
{
  "status": "ok",
  "service": "think-post-backend",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "port": 3001,
  "openaiAvailable": true
}
```

### `POST /generate`

Simple copy generation endpoint.

**Request**:
```json
{
  "prompt": "User's raw content or draft"
}
```

**Response**:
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
    "typography": {...},
    "layout": {...},
    "color": {...}
  },
  "metadata": {
    "processingTimeMs": 1234
  }
}
```

### `POST /api/generate-template`

Full template generation with platform and style options.

**Request**:
```json
{
  "rawText": "User's raw content",
  "platform": "instagram",
  "tone": "professional",
  "contentType": "general"
}
```

See `backend/API_EXAMPLES.md` for more details.

---

## 🛠️ Troubleshooting

### Backend won't start

- Check `GEMINI_API_KEY` is set in `.env`
- Verify port 3001 is not in use
- Check `backend/server.js` logs for errors

### Frontend can't connect to backend

- Verify backend is running: `curl http://localhost:3001/health`
- Check `VITE_API_URL` in frontend environment
- Check browser console for CORS errors

### Adobe Express can't load add-on

- Verify manifest.json is valid JSON
- Check manifest path is correct (absolute path for file://)
- Ensure build was successful: `npm run build`
- Check browser console in Adobe Express

### CORS errors in production

- Verify `FRONTEND_URL` in Render matches Vercel URL exactly
- Ensure no trailing slashes in URLs
- Check backend CORS middleware configuration

---

## 📝 Development Notes

### Adobe Express Add-on Requirements

- **Manifest**: Must be valid JSON, accessible via HTTPS in production
- **HTTPS**: Required for production deployments
- **CSP**: Content Security Policy must allow Adobe Express domains
- **SDK**: Uses `@adobe/ccweb-add-on-scripts` for build tooling

### Build Process

Frontend uses Adobe's official build tools:
- Webpack for bundling
- Babel for transpilation
- TypeScript support
- Asset optimization

### API Integration

- Backend uses Express with CORS middleware
- Frontend uses fetch API for HTTP requests
- Environment variables injected at build time via Webpack DefinePlugin

---

## 🔒 Security

- **Never commit `.env` files** - Use `.env.example` as template
- **Use environment variables** - Never hardcode API keys
- **Enable HTTPS** - Required for production
- **Configure CORS properly** - Only allow trusted origins
- **Rotate API keys** - Regularly update production keys

---

## 📄 License

MIT License - See LICENSE file for details

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test locally and in Adobe Express
5. Submit a pull request

---

## 📞 Support

- **Documentation**: See `DEPLOYMENT.md` for deployment help
- **Issues**: Open an issue on GitHub
- **Adobe Express Docs**: [developer.adobe.com/express/add-ons](https://developer.adobe.com/express/add-ons/)

---

## 🙏 Acknowledgments

- Adobe Express Add-on SDK
- Google Gemini AI
- OpenAI API

---

**Built with ❤️ for Adobe Express**
