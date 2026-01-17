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
    mode?: "generate" | "rethink"; // New: support for generate vs rethink modes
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
        mode?: "generate" | "rethink"; // Generation mode
        source?: "openai" | "fallback"; // AI source used
    };
}

export interface ApiError {
    error: string;
    message: string;
}

export interface GenerateCopyRequest {
    rawText: string;
    platform?: string;
    style?: string;
    tone?: string;
    mode?: "generate" | "rethink";
}

export interface GenerateCopyResponse {
    heading: string;
    subheading: string;
    footer: string;
}

/**
 * Simple generate function that calls /generate endpoint with { prompt: string }
 */
export async function generate(prompt: string): Promise<GenerateTemplateResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/generate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ prompt }),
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

/**
 * Generate template using the AI pipeline (full API with options)
 * @param request - The generation request including rawText, platform, tone, contentType, and mode
 * @param mode - Optional override for mode ("generate" | "rethink")
 */
export async function generateTemplate(
    request: GenerateTemplateRequest,
    mode?: "generate" | "rethink"
): Promise<GenerateTemplateResponse> {
    try {
        // Merge mode parameter if provided
        const requestWithMode = {
            ...request,
            mode: mode || request.mode || "generate"
        };

        const response = await fetch(`${API_BASE_URL}/api/generate-template`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(requestWithMode),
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

/**
 * Generate copy for replacing placeholder text (heading, subheading, footer only)
 */
export async function generateCopy(
    request: GenerateCopyRequest
): Promise<GenerateCopyResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/generate-copy`, {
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

        const data: GenerateCopyResponse = await response.json();

        // Validate response structure
        if (!data.heading || !data.subheading) {
            throw new Error("Invalid response from server: missing required fields");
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

export interface GenerateDesignRequest {
    platform?: string;
    tone?: string;
    mode?: "generate" | "rethink";
    title?: string;  // Content for template system
    body?: string;   // Content for template system
}

/**
 * Generate Design JSON (Stage 2 AI - Design Intelligence)
 * Returns platform-aware design system tokens for canvas rendering
 */
export async function generateDesign(
    request: GenerateDesignRequest
): Promise<import("../types/app.types").DesignJSON> {
    try {
        const response = await fetch(`${API_BASE_URL}/generate-design`, {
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
                const errorText = await response.text();
                errorMessage = errorText || `Server error: ${response.status}`;
            }

            throw new Error(errorMessage);
        }

        const data = await response.json();

        // Validate response structure
        if (!data.colors || !data.fonts || !data.layout) {
            throw new Error("Invalid response from server: missing design fields");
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
