/**
 * AI API Routes
 * Handles all AI-related endpoints
 */

import { Router, Request, Response } from "express";
import { aiController } from "../controllers/ai.controller";

const router = Router();

// POST /api/generate - Simple endpoint that accepts { prompt: string }
router.post("/generate", aiController.generate);

// POST /api/generate-template - Full template generation endpoint
router.post("/generate-template", aiController.generateTemplate);

export default router;
