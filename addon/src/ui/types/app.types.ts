/**
 * App-specific TypeScript types
 */

export interface GeneratedTemplate {
    content: {
        heading: string;
        subheading: string;
        body: string;
        footer: string;
    };
    // Extended text analysis
    textAnalysis?: {
        title: string;
        body: string;
        caption: string;
        hashtags: string[];
    };
    // Platform-aware post size
    postSize?: {
        width: number;
        height: number;
    };
    // Color palette (HEX codes)
    colorPalette?: {
        primaryColor: string;
        secondaryColor: string;
        accentColor: string;
        backgroundColor: string;
    };
    // Font style recommendations
    fontStyles?: {
        headingFont: string;
        bodyFont: string;
    };
    // Content layout analysis
    contentLayout?: {
        titlePosition: "top" | "center" | "bottom" | "left" | "right";
        bodyTextPosition: "top" | "center" | "bottom" | "left" | "right";
        imagePosition: "top" | "center" | "bottom" | "left" | "right" | "background";
        ctaPosition: "top" | "center" | "bottom" | "left" | "right";
    };
    // Image frame indicators
    imageFrames?: Array<{
        frameType: "hero" | "background" | "supporting";
        aspectRatio: "1:1" | "16:9" | "4:3" | "full";
        placement: "top" | "center" | "bottom" | "left" | "right" | "background";
    }>;
    // Legacy fields (for backward compatibility)
    typography: {
        fontFamily: string;
        fontWeight: string;
        spacing: string;
    };
    layout: {
        layoutId: string;
    };
    color: {
        paletteId: string;
        primaryColor?: string;
        secondaryColor?: string;
        accentColor?: string;
        backgroundColor?: string;
    };
}

export interface TemplateMetadata {
    processingTimeMs: number;
    platform: string;
    tone: string;
    contentType: string;
    mode?: "generate" | "rethink"; // Generation mode
    source?: "openai" | "fallback"; // AI source used
}
