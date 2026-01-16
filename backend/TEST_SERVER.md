# Backend Server - Test & Verification Guide

## ✅ Server is Ready

The backend server has been configured with:
- **Express.js** framework
- **CORS** enabled for all origins
- **JSON parsing** middleware
- **Health check** endpoint at `/health`
- **Generate endpoint** at `/generate`
- **Logging** for all requests
- **Error handling** middleware

## 🚀 Start the Server

### Option 1: Using npm start (Recommended)
```bash
cd backend
npm start
```

### Option 2: Using npm run dev (Same as start)
```bash
cd backend
npm run dev
```

### Option 3: Direct node command
```bash
cd backend
node server.js
```

## 📍 Expected Output

When the server starts successfully, you should see:
```
============================================================
✅ Backend Server Started Successfully!
📍 Server listening on http://127.0.0.1:3001
🌐 Also available at http://localhost:3001
🏥 Health check: http://localhost:3001/health
🎨 Generate endpoint: http://localhost:3001/generate
📅 Started at: 2024-01-16T...
============================================================
```

## ✅ Verification Steps

### 1. Test Health Check Endpoint

**In Browser:**
Open: http://localhost:3001/health

**Expected Response:**
```json
{
  "status": "ok",
  "service": "think-post-backend",
  "timestamp": "2024-01-16T...",
  "port": 3001
}
```

**Using PowerShell:**
```powershell
curl http://localhost:3001/health
```

**Using curl:**
```bash
curl http://localhost:3001/health
```

### 2. Test Generate Endpoint

**Using PowerShell:**
```powershell
$body = @{ prompt = "Create a professional social media post" } | ConvertTo-Json
Invoke-RestMethod -Uri http://localhost:3001/generate -Method POST -Body $body -ContentType "application/json"
```

**Using curl:**
```bash
curl -X POST http://localhost:3001/generate -H "Content-Type: application/json" -d "{\"prompt\":\"test\"}"
```

### 3. Test in Adobe Express Add-on

1. Start the backend: `npm start` (in backend folder)
2. Start the add-on: `npm start` (in addon folder) - in a separate terminal
3. Open your add-on in Adobe Express
4. Enter text and click "Generate Template"
5. Should NOT show connection error

## 🔧 Troubleshooting

### Port 3001 Already in Use
```powershell
# Find process using port 3001
Get-NetTCPConnection -LocalPort 3001 | Select-Object OwningProcess

# Kill the process (replace PID with actual process ID)
Stop-Process -Id <PID> -Force
```

### Server Not Starting
- Check that all dependencies are installed: `npm install`
- Verify `.env` file exists in `backend/` folder
- Check for errors in the terminal output

### Connection Refused
- Make sure the server is actually running (check terminal for startup message)
- Verify firewall isn't blocking port 3001
- Try `http://127.0.0.1:3001` instead of `http://localhost:3001`

## 📦 Dependencies Installed

- ✅ express@^4.18.2
- ✅ cors@^2.8.5
- ✅ dotenv@^17.2.3

## 📝 Server Features

1. **CORS Enabled**: Accepts requests from any origin (configured for development)
2. **JSON Parsing**: Automatically parses JSON request bodies
3. **Request Logging**: Logs all incoming requests with timestamp
4. **Error Handling**: Catches and logs all errors
5. **Graceful Shutdown**: Handles SIGINT/SIGTERM signals properly

## 🔗 Endpoints

- `GET /` - Server info and available endpoints
- `GET /health` - Health check endpoint
- `POST /generate` - Generate endpoint (accepts `{ "prompt": "string" }`)

## ⚠️ Important Notes

- Server listens on `127.0.0.1:3001` (localhost only, not accessible from network)
- Keep the terminal window open while using the add-on
- Use `Ctrl+C` to stop the server gracefully
