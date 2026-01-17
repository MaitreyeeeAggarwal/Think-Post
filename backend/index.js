/**
 * Production Backend Entry Point
 * Optimized for Render deployment
 * 
 * This file serves as the main entry point for Render.
 * Simply requires server.js which handles all server setup and startup.
 */

// Load environment variables first
require('dotenv').config();

// Require server.js which sets up and starts the Express server
// server.js handles:
// - Express app configuration
// - CORS setup for Adobe Express and frontend URLs  
// - All API endpoints (/health, /generate, /api/generate-template, /api/process, etc.)
// - Error handling
// - Server startup on the configured PORT and HOST
require('./server.js');
