/**
 * Error handling strategy for malformed AI output
 */

import {
    ContentStructuringOutput,
    TypographyOutput,
    LayoutOutput,
    ColorOutput,
    FontFamily,
    FontWeight,
    Spacing,
    LayoutId,
    PaletteId,
} from "../../types/pipeline.types";

export class PipelineError extends Error {
    constructor(
        message: string,
        public stage: string,
        public originalError?: any,
        public fallbackData?: any
    ) {
        super(message);
        this.name = "PipelineError";
    }
}

/**
 * Extracts JSON from AI response, handling markdown code blocks and extra text
 */
export function extractJSON(text: string): string {
    // Remove markdown code blocks if present
    let cleaned = text.trim();
    
    // Remove ```json or ``` markers
    cleaned = cleaned.replace(/^```json\s*/i, "");
    cleaned = cleaned.replace(/^```\s*/, "");
    cleaned = cleaned.replace(/\s*```$/, "");
    
    // Try to find JSON object boundaries
    const jsonStart = cleaned.indexOf("{");
    const jsonEnd = cleaned.lastIndexOf("}");
    
    if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
        cleaned = cleaned.substring(jsonStart, jsonEnd + 1);
    }
    
    return cleaned.trim();
}

/**
 * Validates and parses Content Structuring output
 */
export function parseContentStructuring(
    rawResponse: string
): ContentStructuringOutput {
    try {
        const jsonText = extractJSON(rawResponse);
        const parsed = JSON.parse(jsonText);

        // Validate required fields
        if (
            typeof parsed.heading !== "string" ||
            typeof parsed.subheading !== "string" ||
            typeof parsed.body !== "string" ||
            typeof parsed.footer !== "string"
        ) {
            throw new Error("Missing or invalid required fields");
        }

        return {
            heading: String(parsed.heading || ""),
            subheading: String(parsed.subheading || ""),
            body: String(parsed.body || ""),
            footer: String(parsed.footer || ""),
        };
    } catch (error) {
        // Fallback: return empty structure
        const fallback: ContentStructuringOutput = {
            heading: "",
            subheading: "",
            body: "",
            footer: "",
        };
        throw new PipelineError(
            `Failed to parse content structuring output: ${error}`,
            "content-structuring",
            error,
            fallback
        );
    }
}

/**
 * Validates and parses Typography output
 */
export function parseTypography(rawResponse: string): TypographyOutput {
    try {
        const jsonText = extractJSON(rawResponse);
        const parsed = JSON.parse(jsonText);

        const validFontFamilies: FontFamily[] = [
            "sans-serif-modern",
            "sans-serif-classic",
            "serif-elegant",
            "serif-traditional",
            "display-bold",
            "script-casual",
            "monospace",
        ];

        const validFontWeights: FontWeight[] = [
            "light",
            "regular",
            "medium",
            "semibold",
            "bold",
        ];

        const validSpacings: Spacing[] = ["compact", "comfortable", "spacious"];

        const fontFamily =
            validFontFamilies.includes(parsed.fontFamily as FontFamily)
                ? (parsed.fontFamily as FontFamily)
                : "sans-serif-modern";

        const fontWeight = validFontWeights.includes(
            parsed.fontWeight as FontWeight
        )
            ? (parsed.fontWeight as FontWeight)
            : "regular";

        const spacing = validSpacings.includes(parsed.spacing as Spacing)
            ? (parsed.spacing as Spacing)
            : "comfortable";

        return {
            fontFamily,
            fontWeight,
            spacing,
        };
    } catch (error) {
        // Fallback: return safe defaults
        const fallback: TypographyOutput = {
            fontFamily: "sans-serif-modern",
            fontWeight: "regular",
            spacing: "comfortable",
        };
        throw new PipelineError(
            `Failed to parse typography output: ${error}`,
            "typography",
            error,
            fallback
        );
    }
}

/**
 * Validates and parses Layout output
 */
export function parseLayout(rawResponse: string): LayoutOutput {
    try {
        const jsonText = extractJSON(rawResponse);
        const parsed = JSON.parse(jsonText);

        const validLayoutIds: LayoutId[] = [
            "centered-hero",
            "split-content",
            "stacked-modern",
            "minimal-header",
            "card-style",
            "banner-style",
            "grid-layout",
            "asymmetric",
        ];

        const layoutId = validLayoutIds.includes(parsed.layoutId as LayoutId)
            ? (parsed.layoutId as LayoutId)
            : "stacked-modern";

        return { layoutId };
    } catch (error) {
        // Fallback: return safe default
        const fallback: LayoutOutput = {
            layoutId: "stacked-modern",
        };
        throw new PipelineError(
            `Failed to parse layout output: ${error}`,
            "layout",
            error,
            fallback
        );
    }
}

/**
 * Validates and parses Color output
 */
export function parseColor(rawResponse: string): ColorOutput {
    try {
        const jsonText = extractJSON(rawResponse);
        const parsed = JSON.parse(jsonText);

        const validPaletteIds: PaletteId[] = [
            "vibrant-energy",
            "calm-professional",
            "warm-friendly",
            "bold-modern",
            "soft-pastel",
            "earthy-natural",
            "elegant-minimal",
            "playful-bright",
            "corporate-formal",
            "creative-artistic",
        ];

        const paletteId = validPaletteIds.includes(parsed.paletteId as PaletteId)
            ? (parsed.paletteId as PaletteId)
            : "calm-professional";

        return { paletteId };
    } catch (error) {
        // Fallback: return safe default
        const fallback: ColorOutput = {
            paletteId: "calm-professional",
        };
        throw new PipelineError(
            `Failed to parse color output: ${error}`,
            "color",
            error,
            fallback
        );
    }
}

/**
 * Retry strategy for AI API calls
 */
export async function retryWithFallback<T>(
    operation: () => Promise<T>,
    maxRetries: number = 2,
    fallback: T
): Promise<T> {
    let lastError: any;

    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            return await operation();
        } catch (error) {
            lastError = error;
            if (attempt < maxRetries) {
                // Exponential backoff
                await new Promise((resolve) =>
                    setTimeout(resolve, Math.pow(2, attempt) * 1000)
                );
                continue;
            }
        }
    }

    // All retries failed, return fallback
    console.warn(
        `Operation failed after ${maxRetries} retries, using fallback:`,
        lastError
    );
    return fallback;
}
