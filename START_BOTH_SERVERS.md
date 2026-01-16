# How to Start Both Add-on and Backend Servers

## Quick Start Guide

You need **TWO separate terminal windows** - one for the add-on and one for the backend.

### Terminal 1: Start the Backend Server

```bash
cd backend
npm run dev
```

**Expected output:**
```
🚀 Think Post Backend Server running on port 3001
📡 Health check: http://localhost:3001/health
🎨 Simple endpoint: http://localhost:3001/generate
🔑 Gemini API key: ✓ Configured
```

**Important:** Keep this terminal window open while using the add-on.

### Terminal 2: Start the Add-on Frontend

```bash
cd addon
npm start
```

**Expected output:**
```
Starting development server...
Add-on server running on port 5241 (or similar)
```

**Important:** Keep this terminal window open as well.

## Valid NPM Scripts

### Backend (`backend/package.json`)
- `npm run dev` - Start development server with hot reload (USE THIS)
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server (requires build first)
- `npm run clean` - Clean build directory

### Add-on (`addon/package.json`)
- `npm start` - Start development server (USE THIS)
- `npm run build` - Build for production
- `npm run clean` - Clean build directory
- `npm run package` - Package for deployment

## Port Configuration

- **Backend:** Port 3001 (configured in `backend/.env`)
- **Add-on Dev Server:** Port 5241 (managed by ccweb-add-on-scripts)
- **Frontend API URL:** `http://localhost:3001` (configured in `addon/src/ui/utils/constants.ts`)

## Troubleshooting

### Port 5241 Already in Use
If you see `EADDRINUSE: address already in use ::1:5241`:
- The add-on dev server is already running in another terminal
- Close the other terminal or use `Ctrl+C` to stop it
- Or find and kill the process: `Get-Process -Name node | Stop-Process -Force`

### Port 3001 Already in Use
If backend can't start on port 3001:
- Check what's using it: `Get-NetTCPConnection -LocalPort 3001`
- Kill the process or change port in `backend/.env`: `PORT=3002`
- Update `addon/src/ui/utils/constants.ts` to match new port

### Missing Script Error
- **Backend:** Use `npm run dev` (NOT `dev:httpss` or `dev:https`)
- **Add-on:** Use `npm start` (NOT `npm run dev`)

## Verification

1. **Backend Health Check:**
   - Open: http://localhost:3001/health
   - Should return: `{"status":"ok","service":"think-post-backend",...}`

2. **Add-on Connection:**
   - Start both servers
   - Open your add-on in Adobe Express
   - Enter text and click "Generate Template"
   - Should NOT show connection error
