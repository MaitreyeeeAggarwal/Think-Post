# Deployment Guide: Backend (Render) + Addon (Vercel)

This guide will walk you through deploying:
- **Backend** → Render.com (Node.js API server)
- **Addon** → Vercel.com (Adobe Express add-on UI)

---

## Step 1: Deploy Backend to Render

### 1.1 Prepare Your Repository
- Ensure all changes are committed and pushed to your Git repository (GitHub/GitLab/Bitbucket)
- Make sure `render.yaml` is in the repository root

### 1.2 Create Render Account & Service

1. Go to [render.com](https://render.com) and sign up/login
2. Click **"New +"** → **"Blueprint"**
3. Connect your Git repository
4. Select your repository from the list
5. Render will detect `render.yaml` automatically
6. Click **"Apply"**

### 1.3 Configure Environment Variables

After the service is created, go to your service dashboard:

1. Navigate to **Environment** tab
2. Add the following environment variables:

   **Required:**
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

   **Optional (for OpenAI fallback):**
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

   **After frontend is deployed (Step 2):**
   ```
   FRONTEND_URL=https://your-frontend.vercel.app
   ```

3. Click **"Save Changes"**
4. The service will automatically redeploy with the new environment variables

### 1.4 Verify Backend Deployment

Once deployed, Render will provide a URL like: `https://think-post-backend.onrender.com`

Test the backend:
```bash
curl https://think-post-backend.onrender.com/health
```

You should see:
```json
{
  "status": "ok",
  "service": "think-post-backend",
  "timestamp": "..."
}
```

**✅ Save this backend URL - you'll need it for Step 2**

---

## Step 2: Deploy Addon to Vercel

### 2.1 Prepare Your Repository

- Ensure all changes are committed and pushed to Git
- Make sure `vercel.json` is in the repository root

### 2.2 Create Vercel Account & Project

1. Go to [vercel.com](https://vercel.com) and sign up/login
2. Click **"Add New..."** → **"Project"**
3. Import your Git repository
4. Vercel will auto-detect the configuration from `vercel.json`

### 2.3 Configure Build Settings

In the project settings, verify:

- **Framework Preset:** Other
- **Root Directory:** `.` (root)
- **Build Command:** `cd addon && npm install && npm run build`
- **Output Directory:** `addon/dist`
- **Install Command:** `cd addon && npm install` (optional, build command handles it)

### 2.4 Set Environment Variables

Before deploying, add environment variables:

1. Go to **Settings** → **Environment Variables**
2. Add the following:

   ```
   VITE_API_URL=https://think-post-backend.onrender.com
   ```
   *(Replace with your actual Render backend URL from Step 1.4)*

3. Select **Production**, **Preview**, and **Development** environments
4. Click **"Save"**

### 2.5 Deploy

1. Go to **Deployments** tab
2. Click **"Redeploy"** (if needed) to trigger a new build with environment variables
3. Wait for the build to complete

### 2.6 Verify Addon Deployment

Once deployed, Vercel will provide a URL like: `https://think-post-addon.vercel.app`

Test the addon:
- Open `https://think-post-addon.vercel.app/index.html` in a browser
- You should see the addon UI loading

**✅ Save this addon URL - you'll need it for Step 3**

---

## Step 3: Update Backend CORS (If Needed)

If your addon has CORS issues, update the backend CORS configuration:

1. Go to your Render service dashboard
2. Add environment variable:

   ```
   FRONTEND_URL=https://think-post-addon.vercel.app
   ```

3. The backend `server.js` already supports this via `process.env.FRONTEND_URL`

---

## Step 4: Configure Adobe Express Manifest

### 4.1 Update Manifest with Production URL

Edit `addon/src/manifest.json` if needed (though it should work as-is for hosted addons).

### 4.2 Submit Addon to Adobe Express

1. Follow Adobe's add-on submission process
2. Use your Vercel deployment URL as the add-on hosting URL
3. Provide the manifest URL: `https://think-post-addon.vercel.app/manifest.json`

---

## Environment Variables Summary

### Render (Backend)
```
NODE_ENV=production (auto-set)
PORT=(auto-set by Render)
GEMINI_API_KEY=your_key_here (REQUIRED)
OPENAI_API_KEY=your_key_here (OPTIONAL)
FRONTEND_URL=https://think-post-addon.vercel.app (set after Vercel deployment)
```

### Vercel (Addon)
```
VITE_API_URL=https://think-post-backend.onrender.com (REQUIRED - your Render backend URL)
```

---

## Troubleshooting

### Backend Issues

**Problem:** Backend returns 500 errors
- **Solution:** Check Render logs → **Logs** tab
- Verify `GEMINI_API_KEY` is set correctly

**Problem:** CORS errors
- **Solution:** Add `FRONTEND_URL` environment variable in Render
- Ensure the URL matches your Vercel deployment exactly

### Addon Issues

**Problem:** Addon can't connect to backend
- **Solution:** Verify `VITE_API_URL` is set correctly in Vercel
- Check that the backend URL includes `https://`
- Test backend health endpoint manually

**Problem:** Build fails in Vercel
- **Solution:** Check build logs in Vercel dashboard
- Ensure all dependencies are in `addon/package.json`
- Verify `addon/package-lock.json` is committed

**Problem:** Addon loads but shows connection errors
- **Solution:** Check browser console for CORS errors
- Verify backend allows your Vercel domain in CORS config
- Ensure `VITE_API_URL` environment variable is set in Vercel

---

## Quick Deploy Commands

### Render (via Render Dashboard)
- Use the Blueprint feature with `render.yaml` (recommended)
- Or manually create service pointing to `backend/` directory

### Vercel (via CLI)
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy (from repo root)
vercel

# Set environment variable
vercel env add VITE_API_URL production
# Enter: https://think-post-backend.onrender.com

# Redeploy
vercel --prod
```

---

## Post-Deployment Checklist

- [ ] Backend health endpoint responds: `https://your-backend.onrender.com/health`
- [ ] Addon UI loads: `https://your-addon.vercel.app/index.html`
- [ ] Environment variables set in both Render and Vercel
- [ ] Backend CORS allows Vercel domain
- [ ] Test addon functionality in Adobe Express
- [ ] Check logs for any errors in both platforms

---

## URLs Reference

After deployment, you'll have:

- **Backend API:** `https://think-post-backend.onrender.com`
  - Health: `/health`
  - Generate: `/api/generate-template`
  - Design: `/generate-design`

- **Addon UI:** `https://think-post-addon.vercel.app`
  - Main: `/index.html`
  - Manifest: `/manifest.json`

---

## Support

For issues:
- **Render:** Check service logs in Render dashboard
- **Vercel:** Check deployment logs in Vercel dashboard
- **Backend:** Check `backend/server.js` logs
- **Addon:** Check browser console when testing addon in Adobe Express