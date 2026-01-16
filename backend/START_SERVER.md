# How to Start and Verify Backend Connection

## Quick Start

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Verify the server is running:**
   - You should see output like:
     ```
     🚀 Think Post Backend Server running on port 3001
     📡 Health check: http://localhost:3001/health
     🎨 Simple endpoint: http://localhost:3001/generate
     🔑 Gemini API key: ✓ Configured
     ```

## Verify Connection

### Option 1: Test in Browser
Open: http://localhost:3001/health

You should see:
```json
{
  "status": "ok",
  "service": "think-post-backend",
  "timestamp": "..."
}
```

### Option 2: Test with curl (PowerShell)
```powershell
curl http://localhost:3001/health
```

### Option 3: Test in Adobe Express Add-on
1. Make sure backend is running (`npm run dev` in backend folder)
2. Open your Adobe Express add-on
3. Enter some text and click "Generate Template"
4. The error should disappear if connection is successful

## Troubleshooting

### Port 3001 already in use?
If you see "port 3001 already in use" error:
1. Find and stop the process using port 3001
2. Or change the port in `.env` file: `PORT=3002`
3. Update `addon/src/ui/utils/constants.ts` with new port

### API Key not found?
- Check that `.env` file exists in `backend/` directory
- Verify `.env` contains: `GEMINI_API_KEY=your-key-here`
- Restart the server after creating/updating `.env`

### Connection refused?
- Make sure the backend server is running (`npm run dev`)
- Check firewall settings
- Verify the URL in `addon/src/ui/utils/constants.ts` matches your backend port
