# Deployment Guide - Think Post Adobe Express Add-on

This guide covers deploying the Think Post add-on to production with:
- **Backend**: Render (Node.js + Express API)
- **Frontend**: Vercel (Static hosting for Adobe Express add-on)

---

## Prerequisites

- Node.js 18+ installed locally
- Git repository set up
- Accounts on:
  - [Render](https://render.com) (for backend)
  - [Vercel](https://vercel.com) (for frontend)
  - [Adobe Express Developer Console](https://developer.adobe.com/express/add-ons/) (for add-on submission)

---

## Step 1: Deploy Backend to Render

### 1.1 Create Render Account and Web Service

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click **"New +"** → **"Web Service"**
3. Connect your Git repository
4. Configure the service:

   - **Name**: `think-post-backend`
   - **Environment**: `Node`
   - **Region**: Choose closest region (Oregon recommended)
   - **Branch**: `main` (or your production branch)
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free tier is sufficient for development

### 1.2 Configure Environment Variables

In Render dashboard, go to **Environment** section and add:

```
NODE_ENV=production
PORT=10000
FRONTEND_URL=https://your-addon.vercel.app
GEMINI_API_KEY=your-gemini-api-key-here
OPENAI_API_KEY=your-openai-api-key-here (optional)
```

**Important**: Replace `FRONTEND_URL` with your actual Vercel deployment URL (you'll update this after Step 2).

### 1.3 Deploy

Click **"Create Web Service"**. Render will:
1. Build your backend
2. Start the server
3. Provide a URL like `https://think-post-backend.onrender.com`

### 1.4 Verify Backend Health

Visit: `https://your-backend.onrender.com/health`

Expected response:
```json
{
  "status": "ok",
  "service": "think-post-backend",
  "timestamp": "...",
  "port": 10000,
  "openaiAvailable": true
}
```

---

## Step 2: Deploy Frontend to Vercel

### 2.1 Install Vercel CLI (Optional)

```bash
npm install -g vercel
```

### 2.2 Deploy via Vercel Dashboard

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click **"Add New..."** → **"Project"**
3. Import your Git repository
4. Configure the project:

   - **Framework Preset**: `Other` (since we use Adobe's build tools)
   - **Root Directory**: `addon`
   - **Build Command**: `npm install && npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### 2.3 Configure Environment Variables

In Vercel dashboard, go to **Settings** → **Environment Variables**:

```
VITE_API_URL=https://your-backend.onrender.com
VITE_ADDON_URL=https://your-addon.vercel.app
```

**Important**: Replace with your actual Render backend URL from Step 1.3.

### 2.4 Deploy

Click **"Deploy"**. Vercel will:
1. Build your add-on using `@adobe/ccweb-add-on-scripts`
2. Deploy the `dist` folder as static files
3. Provide a URL like `https://think-post-addon.vercel.app`

### 2.5 Update Backend CORS

Go back to Render dashboard → Environment Variables, and update:
```
FRONTEND_URL=https://your-addon.vercel.app
```

Then restart the Render service to apply the CORS changes.

---

## Step 3: Update Adobe Express Manifest

The manifest needs to point to your production frontend URL.

### 3.1 For Production Builds

The manifest in `addon/src/manifest.json` uses relative paths for local development. For production:

1. Build the add-on with production environment:
   ```bash
   cd addon
   export VITE_API_URL=https://your-backend.onrender.com
   export VITE_ADDON_URL=https://your-addon.vercel.app
   npm run build
   ```

2. The built manifest in `addon/dist/manifest.json` should reference the correct URLs.

### 3.2 Manifest Structure

The manifest is automatically generated during build. Key points:

- **Local Development**: `main` points to `index.html` (relative path)
- **Production**: Vercel serves `index.html` at your deployment URL

Adobe Express loads the manifest from your deployment URL, so relative paths work automatically.

---

## Step 4: Test in Adobe Express

### 4.1 Load Add-on Locally (Development)

1. Open Adobe Express
2. Create a new design
3. Go to **Add-ons** → **Manage Add-ons**
4. Click **"Install Custom Add-on"**
5. Enter your local manifest path: `file:///path/to/addon/dist/manifest.json`

### 4.2 Load Add-on from Production URL

1. Open Adobe Express
2. Create a new design
3. Go to **Add-ons** → **Manage Add-ons**
4. Click **"Install Custom Add-on"**
5. Enter your production manifest URL: `https://your-addon.vercel.app/manifest.json`

---

## Step 5: Submit to Adobe Express Add-ons Directory

Once tested, submit your add-on:

1. Go to [Adobe Express Developer Console](https://developer.adobe.com/express/add-ons/)
2. Click **"Create Add-on"**
3. Fill in:
   - **Name**: Think Post
   - **Description**: AI-powered content generation
   - **Manifest URL**: `https://your-addon.vercel.app/manifest.json`
   - **Privacy Policy**: Your privacy policy URL
   - **Support URL**: Your support contact
4. Submit for review

---

## Environment Variables Reference

### Backend (Render)

| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment | `production` |
| `PORT` | Server port (auto-set by Render) | `10000` |
| `FRONTEND_URL` | Frontend deployment URL | `https://your-addon.vercel.app` |
| `GEMINI_API_KEY` | Google Gemini API key (required) | `AIza...` |
| `OPENAI_API_KEY` | OpenAI API key (optional) | `sk-...` |

### Frontend (Vercel)

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `https://your-backend.onrender.com` |
| `VITE_ADDON_URL` | Frontend deployment URL | `https://your-addon.vercel.app` |

---

## Troubleshooting

### CORS Errors

**Symptom**: Frontend cannot connect to backend.

**Solution**:
1. Verify `FRONTEND_URL` in Render matches your Vercel URL exactly
2. Ensure backend CORS middleware allows your frontend origin
3. Check browser console for specific CORS error

### API Connection Failed

**Symptom**: "Cannot connect to backend server" error.

**Solution**:
1. Verify `VITE_API_URL` in Vercel matches your Render backend URL
2. Test backend health endpoint: `https://your-backend.onrender.com/health`
3. Check Render logs for errors

### Manifest Not Loading

**Symptom**: Adobe Express cannot load the add-on.

**Solution**:
1. Verify manifest is accessible: `https://your-addon.vercel.app/manifest.json`
2. Check manifest JSON is valid
3. Ensure HTTPS is used (Adobe requires HTTPS for production)

### Build Failures

**Symptom**: Build fails on Vercel or Render.

**Solution**:
1. Check build logs in dashboard
2. Verify Node.js version compatibility (18+)
3. Ensure all dependencies are in `package.json`
4. Test build locally: `npm run build`

---

## Local Development

### Running Backend Locally

```bash
cd backend
cp .env.example .env
# Edit .env with your API keys
npm install
npm start
```

Backend runs on `http://localhost:3001`

### Running Frontend Locally

```bash
cd addon
cp .env.example .env
# Edit .env with VITE_API_URL=http://localhost:3001
npm install
npm start
```

Frontend dev server runs on `http://localhost:8080` (or port shown)

### Testing with Adobe Express

1. Build frontend: `cd addon && npm run build`
2. Load manifest from `addon/dist/manifest.json` in Adobe Express

---

## Security Best Practices

1. **Never commit `.env` files** - Use `.env.example` as template
2. **Use environment variables** - Never hardcode API keys
3. **Enable HTTPS** - Required for production
4. **Set CORS properly** - Only allow your frontend URL
5. **Rotate API keys** - Regularly update keys in production

---

## Cost Estimation

### Render (Backend)
- **Free Tier**: 750 hours/month, sleeps after 15 min inactivity
- **Starter**: $7/month for always-on service

### Vercel (Frontend)
- **Free Tier**: Unlimited static hosting, 100GB bandwidth
- **Pro**: $20/month for team features

### Estimated Monthly Cost: **$0-7** (free tier sufficient for development/testing)

---

## Support

For issues:
1. Check [Render Documentation](https://render.com/docs)
2. Check [Vercel Documentation](https://vercel.com/docs)
3. Check [Adobe Express Add-ons Documentation](https://developer.adobe.com/express/add-ons/docs/)

---

**Last Updated**: 2024
