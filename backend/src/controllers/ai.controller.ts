/**
 * AI Controller
 * Handles AI-related request processing
 */

import { Request, Response } from "express";
import { PipelineService } from "../services/pipeline/pipeline.service";
import { GeminiService } from "../services/gemini.service";
import { Platform, Tone, ContentType } from "../types/pipeline.types";

interface GenerateTemplateRequest {
    rawText: string;
    platform?: Platform;
    tone?: Tone;
    contentType?: ContentType;
}

class AIController {
    private pipelineService: PipelineService;

    constructor() {
        // Initialize Gemini service with API key from environment
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error("GEMINI_API_KEY environment variable is required");
        }

        const geminiService = new GeminiService(apiKey);
        this.pipelineService = new PipelineService(geminiService);
    }

    /**
     * POST /api/generate
     * Simple endpoint that accepts { prompt: string } and generates a template
     */
    generate = async (req: Request, res: Response): Promise<void> => {
        try {
            const { prompt } = req.body;

            // Validate required field
            if (!prompt || typeof prompt !== "string" || prompt.trim().length === 0) {
                res.status(400).json({
                    error: "Invalid request",
                    message: "prompt is required and must be a non-empty string",
                });
                return;
            }

            // Convert prompt to rawText and use existing pipeline with defaults
            const rawText = prompt.trim();
            const platform: Platform = "general";
            const tone: Tone = "professional";
            const contentType: ContentType = "general";

            // Execute the 4-stage AI pipeline
            console.log("Starting AI pipeline processing for /generate endpoint...");
            const startTime = Date.now();

            const result = await this.pipelineService.processPipeline(
                rawText,
                platform,
                tone,
                contentType
            );

            const processingTime = Date.now() - startTime;
            console.log(`Pipeline completed in ${processingTime}ms`);

            // Return the complete template
            res.status(200).json({
                success: true,
                template: result,
                metadata: {
                    processingTimeMs: processingTime,
                    platform: platform,
                    tone: tone,
                    contentType: contentType,
                },
            });
        } catch (error: any) {
            console.error("Error in /generate endpoint:", error);

            // Handle specific error types
            if (error.message?.includes("API key")) {
                res.status(500).json({
                    error: "Configuration error",
                    message: "Gemini API key is not configured correctly",
                });
                return;
            }

            if (error.message?.includes("quota") || error.message?.includes("rate limit")) {
                res.status(429).json({
                    error: "Rate limit exceeded",
                    message: "AI service quota exceeded. Please try again later.",
                });
                return;
            }

            // Generic error response
            res.status(500).json({
                error: "Internal server error",
                message: error.message || "Failed to generate template",
            });
        }
    };

    /**
     * POST /api/generate-template
     * Generates a complete design template using the 4-stage AI pipeline
     */
    generateTemplate = async (req: Request, res: Response): Promise<void> => {
        try {
            const { rawText, platform, tone, contentType }: GenerateTemplateRequest = req.body;

            // Validate required field
            if (!rawText || typeof rawText !== "string" || rawText.trim().length === 0) {
                res.status(400).json({
                    error: "Invalid request",
                    message: "rawText is required and must be a non-empty string",
                });
                return;
            }

            // Validate optional fields
            const validPlatforms: Platform[] = [
                "instagram",
                "linkedin",
                "twitter",
                "facebook",
                "general",
            ];
            const validTones: Tone[] = [
                "professional",
                "business",
                "friendly",
                "casual",
                "energetic",
                "exciting",
                "calm",
                "peaceful",
                "bold",
                "dramatic",
                "elegant",
                "sophisticated",
                "natural",
                "organic",
                "creative",
                "artistic",
                "minimal",
                "clean",
            ];
            const validContentTypes: ContentType[] = [
                "announcement",
                "article",
                "story",
                "post",
                "update",
                "promotion",
                "event",
                "product",
                "feature",
                "creative",
                "artistic",
                "general",
            ];

            const validatedPlatform: Platform =
                platform && validPlatforms.includes(platform)
                    ? platform
                    : "general";

            const validatedTone: Tone =
                tone && validTones.includes(tone) ? tone : "professional";

            const validatedContentType: ContentType =
                contentType && validContentTypes.includes(contentType)
                    ? contentType
                    : "general";

            // Execute the 4-stage AI pipeline
            console.log("Starting AI pipeline processing...");
            const startTime = Date.now();

            const result = await this.pipelineService.processPipeline(
                rawText.trim(),
                validatedPlatform,
                validatedTone,
                validatedContentType
            );

            const processingTime = Date.now() - startTime;
            console.log(`Pipeline completed in ${processingTime}ms`);

            // Return the complete template
            res.status(200).json({
                success: true,
                template: result,
                metadata: {
                    processingTimeMs: processingTime,
                    platform: validatedPlatform,
                    tone: validatedTone,
                    contentType: validatedContentType,
                },
            });
        } catch (error: any) {
            console.error("Error generating template:", error);

            // Handle specific error types
            if (error.message?.includes("API key")) {
                res.status(500).json({
                    error: "Configuration error",
                    message: "Gemini API key is not configured correctly",
                });
                return;
            }

            if (error.message?.includes("quota") || error.message?.includes("rate limit")) {
                res.status(429).json({
                    error: "Rate limit exceeded",
                    message: "AI service quota exceeded. Please try again later.",
                });
                return;
            }

            // Generic error response
            res.status(500).json({
                error: "Internal server error",
                message: error.message || "Failed to generate template",
            });
        }
    };
}

// Export singleton instance
export const aiController = new AIController();
