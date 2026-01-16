/**
 * Gemini 1.5 Flash API Service
 * Handles all communication with Google's Gemini API
 */

import { GoogleGenerativeAI } from "@google/generative-ai";

export class GeminiService {
    private model: any;

    constructor(apiKey: string) {
        if (!apiKey) {
            throw new Error("Gemini API key is required");
        }

        const genAI = new GoogleGenerativeAI(apiKey);
        // Use Gemini 1.5 Flash model
        this.model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    }

    /**
     * Generate content using Gemini 1.5 Flash
     * @param prompt - The prompt to send to the AI
     * @returns The generated text response
     */
    async generateContent(prompt: string): Promise<string> {
        try {
            const result = await this.model.generateContent(prompt);
            const response = await result.response;
            const text = response.text();

            if (!text || text.trim().length === 0) {
                throw new Error("Empty response from Gemini API");
            }

            return text.trim();
        } catch (error: any) {
            console.error("Gemini API error:", error);
            
            // Handle specific Gemini API errors
            if (error.message?.includes("API_KEY")) {
                throw new Error("Invalid Gemini API key");
            }
            if (error.message?.includes("quota") || error.message?.includes("rate limit")) {
                throw new Error("Gemini API quota exceeded. Please try again later.");
            }
            if (error.message?.includes("safety")) {
                throw new Error("Content was blocked by safety filters");
            }

            throw new Error(`Gemini API error: ${error.message || "Unknown error"}`);
        }
    }
}
