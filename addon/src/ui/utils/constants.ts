/**
 * UI Constants
 * Environment-aware configuration for development and production
 */

// Backend API base URL
// Uses VITE_API_URL from environment variables (injected at build time via webpack)
// Falls back to localhost for development
// In production, VITE_API_URL should be set to your deployed backend URL (e.g., https://your-backend.onrender.com)
// 
// Webpack DefinePlugin injects process.env.VITE_API_URL at build time
// For Vercel: Set VITE_API_URL in environment variables
// For local: Set in .env file or export before building
export const API_BASE_URL = (process.env.VITE_API_URL as string) || "http://localhost:3001";
