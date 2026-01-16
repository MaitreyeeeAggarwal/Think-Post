/**
 * AI API Routes
 * Handles all AI-related endpoints
 */

import { Router, Request, Response } from "express";
import { aiController } from "../controllers/ai.controller";

const router = Router();

// POST /api/generate-template
router.post("/generate-template", aiController.generateTemplate);

export default router;
