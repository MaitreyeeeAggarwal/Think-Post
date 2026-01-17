/**
 * UI Constants
 * Environment-aware configuration for development and production
 * 
 * Vite uses import.meta.env for environment variables
 * All VITE_* variables are exposed to the client
 */

// Backend API base URL
// Uses VITE_API_URL from environment variables (injected at build time by Vite)
// Falls back to localhost for development
// In production, VITE_API_URL should be set to your deployed backend URL (e.g., https://your-backend.onrender.com)
export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
