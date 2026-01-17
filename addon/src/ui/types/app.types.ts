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

/**
 * Design JSON Structure (Stage 2 AI Output)
 * Strict design system tokens for canvas rendering
 */
export interface DesignJSON {
    platform: string;
    theme: string;
    colors: {
        background: string; // HEX color
        heading: string; // HEX color
        body: string; // HEX color
        accent: string; // HEX color
    };
    fonts: {
        heading: { family: string; size: number; weight: "bold" | "medium" | "regular" };
        subheading: { family: string; size: number; weight: "bold" | "medium" | "regular" };
        body: { family: string; size: number; weight: "bold" | "medium" | "regular" };
        footer: { family: string; size: number; weight: "bold" | "medium" | "regular" };
    };
    layout: {
        padding: number;
        gap: number;
        alignment: "center" | "left" | "right";
        card: {
            enabled: boolean;
            radius: number;
            opacity: number;
        };
    };
    elements: {
        divider: boolean;
        accentShape: "rounded-rectangle" | "circle" | "none";
    };
    visual_requirements?: {
        minimum_components: number;
        must_include_one_of: Array<"card" | "split_layout" | "background_panel" | "accent_block">;
        must_include_one_of_secondary: Array<"divider" | "icon" | "highlight_box" | "callout">;
    };
    hierarchy_enforcement?: {
        primary_element: "heading" | "headline" | "subheading" | "body" | "footer";
        secondary_element: "heading" | "headline" | "subheading" | "body" | "footer";
        primary_width_percent: number; // 0-100, e.g. 65
        secondary_opacity: number; // 0-1, e.g. 0.85
    };
}
