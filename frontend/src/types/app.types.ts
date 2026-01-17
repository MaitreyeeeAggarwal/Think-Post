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
    textAnalysis?: {
        title: string;
        body: string;
        caption: string;
        hashtags: string[];
    };
    postSize?: {
        width: number;
        height: number;
    };
    colorPalette?: {
        primaryColor: string;
        secondaryColor: string;
        accentColor: string;
        backgroundColor: string;
    };
    fontStyles?: {
        headingFont: string;
        bodyFont: string;
    };
    contentLayout?: {
        titlePosition: "top" | "center" | "bottom" | "left" | "right";
        bodyTextPosition: "top" | "center" | "bottom" | "left" | "right";
        imagePosition: "top" | "center" | "bottom" | "left" | "right" | "background";
        ctaPosition: "top" | "center" | "bottom" | "left" | "right";
    };
    imageFrames?: Array<{
        frameType: "hero" | "background" | "supporting";
        aspectRatio: "1:1" | "16:9" | "4:3" | "full";
        placement: "top" | "center" | "bottom" | "left" | "right" | "background";
    }>;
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
    mode?: "generate" | "rethink";
    source?: "openai" | "fallback";
}

/**
 * Design JSON Structure (Stage 2 AI Output)
 */
export interface DesignJSON {
    platform: string;
    theme: string;
    colors: {
        background: string;
        heading: string;
        body: string;
        accent: string;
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
        primary_width_percent: number;
        secondary_opacity: number;
    };
}
