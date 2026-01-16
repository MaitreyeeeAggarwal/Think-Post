// This interface declares all the APIs that the document sandbox runtime ( i.e. code.ts ) exposes to the UI/iframe runtime
import { GeneratedTemplate } from "../ui/types/app.types";

export interface DocumentSandboxApi {
    createRectangle(): void;
    /**
     * Insert Think Post template into the canvas
     * @param template - The generated template from AI pipeline
     * @returns Promise with success status and error message if failed
     */
    insertTemplate(template: GeneratedTemplate): Promise<{ success: boolean; error?: string; insertedElements?: number }>;
}
