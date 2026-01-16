/**
 * API Service
 * Handles all backend API calls
 */

import { API_BASE_URL } from "../utils/constants";

export interface GenerateTemplateRequest {
    rawText: string;
    platform?: "instagram" | "linkedin" | "twitter" | "facebook" | "general";
    tone?:
        | "professional"
        | "business"
        | "friendly"
        | "casual"
        | "energetic"
        | "exciting"
        | "calm"
        | "peaceful"
        | "bold"
        | "dramatic"
        | "elegant"
        | "sophisticated"
        | "natural"
        | "organic"
        | "creative"
        | "artistic"
        | "minimal"
        | "clean";
    contentType?:
        | "announcement"
        | "article"
        | "story"
        | "post"
        | "update"
        | "promotion"
        | "event"
        | "product"
        | "feature"
        | "creative"
        | "artistic"
        | "general";
}

export interface ContentStructure {
    heading: string;
    subheading: string;
    body: string;
    footer: string;
}

export interface TypographySpec {
    fontFamily: string;
    fontWeight: string;
    spacing: string;
}

export interface LayoutSpec {
    layoutId: string;
}

export interface ColorSpec {
    paletteId: string;
}

export interface GeneratedTemplate {
    content: ContentStructure;
    typography: TypographySpec;
    layout: LayoutSpec;
    color: ColorSpec;
}

export interface GenerateTemplateResponse {
    success: boolean;
    template: GeneratedTemplate;
    metadata: {
        processingTimeMs: number;
        platform: string;
        tone: string;
        contentType: string;
    };
}

export interface ApiError {
    error: string;
    message: string;
}

/**
 * Generate template using the AI pipeline
 */
export async function generateTemplate(
    request: GenerateTemplateRequest
): Promise<GenerateTemplateResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/api/generate-template`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(request),
        });

        // Handle non-JSON error responses
        if (!response.ok) {
            let errorMessage: string;
            try {
                const errorData: ApiError = await response.json();
                errorMessage = errorData.message || errorData.error || "Unknown error";
            } catch {
                // If response is not JSON, get text
                const errorText = await response.text();
                errorMessage = errorText || `Server error: ${response.status}`;
            }

            throw new Error(errorMessage);
        }

        const data: GenerateTemplateResponse = await response.json();

        if (!data.success || !data.template) {
            throw new Error("Invalid response from server");
        }

        return data;
    } catch (error: any) {
        // Handle network errors
        if (error.name === "TypeError" && error.message.includes("fetch")) {
            throw new Error(
                "Cannot connect to backend server. Please ensure the server is running on port 3001."
            );
        }

        // Re-throw with original message
        throw error;
    }
}
