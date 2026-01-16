/**
 * Express Server Entry Point
 * Think Post Backend API
 */

// Load environment variables from .env file
import dotenv from "dotenv";
dotenv.config();

import express, { Express } from "express";
import { corsMiddleware } from "./middleware/cors.middleware";
import { errorMiddleware } from "./middleware/error.middleware";
import aiRoutes from "./routes/ai.routes";
import { aiController } from "./controllers/ai.controller";

const app: Express = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(express.json({ limit: "10mb" })); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
app.use(corsMiddleware); // CORS configuration

// Health check endpoint
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        service: "think-post-backend",
        timestamp: new Date().toISOString(),
    });
});

// API Routes
app.use("/api", aiRoutes);

// Simple /generate endpoint at root level (for compatibility)
app.post("/api/generate-template", (req, res) => {
    console.log("Route hit!");
    res.json({ message: "Backend connected" });
  });
// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: "Not found",
        message: `Route ${req.method} ${req.path} not found`,
    });
});

// Error handling middleware (must be last)
app.use(errorMiddleware);

// Start server
if (require.main === module) {
    // Check for required environment variables
    if (!process.env.GEMINI_API_KEY) {
        console.error("ERROR: GEMINI_API_KEY environment variable is required");
        console.error("Please set it in your .env file or environment");
        process.exit(1);
    }

    app.listen(PORT, () => {
        console.log(`🚀 Think Post Backend Server running on port ${PORT}`);
        console.log(`📡 Health check: http://localhost:${PORT}/health`);
        console.log(`🎨 Simple endpoint: http://localhost:${PORT}/generate`);
        console.log(`🎨 Full API endpoint: http://localhost:${PORT}/api/generate-template`);
        console.log(`🔑 Gemini API key: ${process.env.GEMINI_API_KEY ? "✓ Configured" : "✗ Missing"}`);
    });
}

export default app;
