# Think Post - Deployment Guide

This guide covers deploying the Think Post Adobe Express Add-on with:
- **Frontend**: Vite + React (Vercel)
- **Backend**: Node.js + Express (Render)
- **Manifest**: Adobe Express compatible

---

## Prerequisites

- Node.js 18+ installed
- Git repository set up
- Vercel account (for frontend)
- Render account (for backend)
- Adobe Express Developer account

---

## Step 1: Backend Setup (Render)

### 1.1 Prepare Backend

The backend is already configured in `backend/` folder.

**Environment Variables** (set in Render dashboard):
- `PORT` - Auto-set by Render (default: 3001)
- `NODE_ENV=production`
- `FRONTEND_URL` - Your Vercel frontend URL (e.g., `https://think-post.vercel.app`)
- `OPENAI_API_KEY` - (Optional) For enhanced AI features
- `GEMINI_API_KEY` - (Optional) For Gemini AI features

### 1.2 Deploy to Render

1. **Create a new Web Service** in Render dashboard
2. **Connect your Git repository**
3. **Configure:**
   - **Name**: `think-post-backend`
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Node Version**: `18` or higher

4. **Set Environment Variables** (see 1.1 above)

5. **Deploy** - Render will automatically deploy on push to main branch

### 1.3 Verify Backend

After deployment, test the health endpoint:
```bash
curl https://your-backend.onrender.com/health
```

Expected response:
```json
{
  "status": "ok",
  "service": "think-post-backend",
  "timestamp": "...",
  "port": 3001
}
```

---

## Step 2: Frontend Setup (Vercel)

### 2.1 Copy Required Assets

Before deploying, copy these assets:
```bash
# Copy logo from addon to frontend
mkdir -p frontend/src/assets/images
cp addon/src/ui/assets/images/logo.svg frontend/src/assets/images/logo.svg

# Copy sandbox code (for document integration)
cp addon/src/sandbox/code.js frontend/public/code.js
```

### 2.2 Prepare Frontend

1. **Create `.env.local`** in `frontend/`:
```env
VITE_API_URL=https://your-backend.onrender.com
```

2. **Install dependencies**:
```bash
cd frontend
npm install
```

3. **Test locally**:
```bash
npm run dev
```

### 2.3 Deploy to Vercel

**Option A: Vercel CLI**
```bash
cd frontend
npx vercel --prod
```

**Option B: Vercel Dashboard**
1. **Import Git Repository** in Vercel
2. **Configure:**
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

3. **Set Environment Variables**:
   - `VITE_API_URL` = `https://your-backend.onrender.com`

4. **Deploy**

### 2.4 Configure Vercel Headers (for Adobe Express iframe)

The `vercel.json` is already configured, but verify it includes:
```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "ALLOW-FROM https://express.adobe.com"
        },
        {
          "key": "Content-Security-Policy",
          "value": "frame-ancestors https://express.adobe.com https://new.express.adobe.com https://www.express.adobe.com"
        }
      ]
    }
  ]
}
```

---

## Step 3: Update Manifest for Production

### 3.1 Local Development Manifest

For local testing, the manifest `main` entry should point to:
```json
{
  "entryPoints": [
    {
      "type": "panel",
      "id": "panel1",
      "main": "http://localhost:5173/index.html",
      "documentSandbox": "http://localhost:5173/code.js"
    }
  ]
}
```

### 3.2 Production Manifest

Update the root `manifest.json` with your Vercel URL:
```json
{
  "entryPoints": [
    {
      "type": "panel",
      "id": "panel1",
      "main": "https://your-app.vercel.app/index.html",
      "documentSandbox": "https://your-app.vercel.app/code.js"
    }
  ]
}
```

**Note**: Adobe Express requires HTTPS for production manifests.

---

## Step 4: Local Development

### 4.1 Start Backend

```bash
cd backend
npm install
cp .env.example .env  # Edit .env with your values
npm start
```

Backend runs on `http://localhost:3001`

### 4.2 Start Frontend

```bash
cd frontend
npm install
cp .env.example .env.local  # Edit with VITE_API_URL=http://localhost:3001
npm run dev
```

Frontend runs on `http://localhost:5173`

### 4.3 Test in Adobe Express

1. **Load manifest** in Adobe Express Developer Tools:
   - Use localhost URL for `main` field
   - Ensure manifest is accessible via HTTP/HTTPS

2. **Test add-on** functionality

---

## Step 5: Environment Variables Reference

### Backend (Render)

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port (auto-set by Render) | No |
| `NODE_ENV` | Environment (`production`) | Yes |
| `FRONTEND_URL` | Vercel frontend URL | Yes |
| `OPENAI_API_KEY` | OpenAI API key | No |
| `GEMINI_API_KEY` | Gemini API key | No |

### Frontend (Vercel)

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_API_URL` | Backend API URL | Yes |

---

## Step 6: Common Issues & Solutions

### CORS Errors

**Problem**: Frontend can't connect to backend

**Solution**:
1. Verify `FRONTEND_URL` in backend matches your Vercel URL exactly
2. Check backend CORS configuration in `backend/server.js`
3. Ensure both URLs use HTTPS in production

### Iframe Blocking

**Problem**: Add-on doesn't load in Adobe Express

**Solution**:
1. Verify `vercel.json` has correct headers
2. Check manifest uses HTTPS URLs
3. Ensure `X-Frame-Options` allows `express.adobe.com`

### API Connection Failed

**Problem**: Frontend can't reach backend

**Solution**:
1. Verify `VITE_API_URL` in Vercel environment variables
2. Test backend health endpoint directly
3. Check backend logs in Render dashboard
4. Verify backend CORS allows your frontend origin

### Build Failures

**Problem**: Vercel build fails

**Solution**:
1. Check Node version (use 18+)
2. Verify all dependencies in `package.json`
3. Check build logs for specific errors
4. Ensure `vite.config.ts` is correct

---

## Step 7: Adobe Express Submission

Before submitting to Adobe:

1. ✅ **Test in production** (Vercel + Render)
2. ✅ **Verify all features work**
3. ✅ **Check manifest uses HTTPS**
4. ✅ **Test document sandbox integration**
5. ✅ **Verify CORS and headers are correct**
6. ✅ **Review security practices** (no secrets in frontend)

---

## File Structure Summary

```
.
├── backend/              # Backend API (Render)
│   ├── index.js         # Entry point for Render
│   ├── server.js        # Express server
│   ├── package.json     # Dependencies
│   └── .env.example     # Environment template
│
├── frontend/            # Frontend app (Vercel)
│   ├── src/
│   │   ├── main.tsx     # Entry point
│   │   ├── components/
│   │   ├── services/
│   │   └── types/
│   ├── public/
│   │   └── code.js      # Document sandbox (copy from addon)
│   ├── package.json
│   ├── vite.config.ts
│   └── vercel.json      # Vercel configuration
│
└── manifest.json        # Adobe Express manifest
```

---

## Next Steps

1. Deploy backend to Render
2. Deploy frontend to Vercel
3. Update manifest with production URLs
4. Test end-to-end in Adobe Express
5. Submit to Adobe Express marketplace

---

## Support

For issues:
- Check Render logs: Render Dashboard → Your Service → Logs
- Check Vercel logs: Vercel Dashboard → Your Project → Deployments → View Logs
- Review Adobe Express documentation
