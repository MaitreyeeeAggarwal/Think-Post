/**
 * Main AI Pipeline Service
 * Orchestrates the 4-stage processing pipeline
 */

import { GeminiService } from "../gemini.service";
import {
    buildContentStructuringPrompt,
} from "../prompts/content-structuring.prompt";
import { buildTypographyPrompt } from "../prompts/typography.prompt";
import { buildLayoutPrompt } from "../prompts/layout.prompt";
import { buildColorPrompt } from "../prompts/color.prompt";
import {
    parseContentStructuring,
    parseTypography,
    parseLayout,
    parseColor,
    retryWithFallback,
    PipelineError,
} from "./error-handler";
import {
    PipelineOutput,
    ContentStructuringOutput,
    TypographyOutput,
    LayoutOutput,
    ColorOutput,
    Platform,
    Tone,
    ContentType,
} from "../../types/pipeline.types";

export class PipelineService {
    constructor(private geminiService: GeminiService) {}

    /**
     * Execute the complete 4-stage AI pipeline
     */
    async processPipeline(
        rawText: string,
        platform: Platform = "general",
        tone: Tone = "professional",
        contentType: ContentType = "general"
    ): Promise<PipelineOutput> {
        try {
            // Stage 1: Content Structuring
            const content = await this.stage1ContentStructuring(rawText);

            // Stage 2: Typography (depends on Stage 1)
            const typography = await this.stage2Typography(content, platform);

            // Stage 3: Layout (depends on Stage 1)
            const layout = await this.stage3Layout(contentType, content);

            // Stage 4: Color (independent)
            const color = await this.stage4Color(tone, platform);

            return {
                content,
                typography,
                layout,
                color,
            };
        } catch (error) {
            if (error instanceof PipelineError) {
                // If we have fallback data, use it
                if (error.fallbackData) {
                    console.warn(
                        `Using fallback data for stage ${error.stage}:`,
                        error
                    );
                    // Continue with fallback, but log the error
                } else {
                    throw error;
                }
            }
            throw error;
        }
    }

    /**
     * Stage 1: Content Structuring
     */
    private async stage1ContentStructuring(
        rawText: string
    ): Promise<ContentStructuringOutput> {
        const prompt = buildContentStructuringPrompt(rawText);

        const fallback: ContentStructuringOutput = {
            heading: "",
            subheading: "",
            body: rawText, // Use raw text as body if parsing fails
            footer: "",
        };

        return retryWithFallback(
            async () => {
                const response = await this.geminiService.generateContent(prompt);
                return parseContentStructuring(response);
            },
            2,
            fallback
        );
    }

    /**
     * Stage 2: Typography
     */
    private async stage2Typography(
        content: ContentStructuringOutput,
        platform: Platform
    ): Promise<TypographyOutput> {
        const prompt = buildTypographyPrompt(content, platform);

        const fallback: TypographyOutput = {
            fontFamily: "sans-serif-modern",
            fontWeight: "regular",
            spacing: "comfortable",
        };

        return retryWithFallback(
            async () => {
                const response = await this.geminiService.generateContent(prompt);
                return parseTypography(response);
            },
            2,
            fallback
        );
    }

    /**
     * Stage 3: Layout
     */
    private async stage3Layout(
        contentType: ContentType,
        content: ContentStructuringOutput
    ): Promise<LayoutOutput> {
        const prompt = buildLayoutPrompt(contentType, content);

        const fallback: LayoutOutput = {
            layoutId: "stacked-modern",
        };

        return retryWithFallback(
            async () => {
                const response = await this.geminiService.generateContent(prompt);
                return parseLayout(response);
            },
            2,
            fallback
        );
    }

    /**
     * Stage 4: Color
     */
    private async stage4Color(
        tone: Tone,
        platform: Platform
    ): Promise<ColorOutput> {
        const prompt = buildColorPrompt(tone, platform);

        const fallback: ColorOutput = {
            paletteId: "calm-professional",
        };

        return retryWithFallback(
            async () => {
                const response = await this.geminiService.generateContent(prompt);
                return parseColor(response);
            },
            2,
            fallback
        );
    }
}
