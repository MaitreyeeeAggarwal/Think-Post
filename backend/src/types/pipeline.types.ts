/**
 * TypeScript types and JSON schemas for AI pipeline outputs
 */

// Stage 1: Content Structuring Output
export interface ContentStructuringOutput {
    heading: string;
    subheading: string;
    body: string;
    footer: string;
}

export const ContentStructuringSchema = {
    type: "object",
    required: ["heading", "subheading", "body", "footer"],
    properties: {
        heading: { type: "string" },
        subheading: { type: "string" },
        body: { type: "string" },
        footer: { type: "string" },
    },
    additionalProperties: false,
} as const;

// Stage 2: Typography Output
export type FontFamily =
    | "sans-serif-modern"
    | "sans-serif-classic"
    | "serif-elegant"
    | "serif-traditional"
    | "display-bold"
    | "script-casual"
    | "monospace";

export type FontWeight = "light" | "regular" | "medium" | "semibold" | "bold";

export type Spacing = "compact" | "comfortable" | "spacious";

export interface TypographyOutput {
    fontFamily: FontFamily;
    fontWeight: FontWeight;
    spacing: Spacing;
}

export const TypographySchema = {
    type: "object",
    required: ["fontFamily", "fontWeight", "spacing"],
    properties: {
        fontFamily: {
            type: "string",
            enum: [
                "sans-serif-modern",
                "sans-serif-classic",
                "serif-elegant",
                "serif-traditional",
                "display-bold",
                "script-casual",
                "monospace",
            ],
        },
        fontWeight: {
            type: "string",
            enum: ["light", "regular", "medium", "semibold", "bold"],
        },
        spacing: {
            type: "string",
            enum: ["compact", "comfortable", "spacious"],
        },
    },
    additionalProperties: false,
} as const;

// Stage 3: Layout Output
export type LayoutId =
    | "centered-hero"
    | "split-content"
    | "stacked-modern"
    | "minimal-header"
    | "card-style"
    | "banner-style"
    | "grid-layout"
    | "asymmetric";

export interface LayoutOutput {
    layoutId: LayoutId;
}

export const LayoutSchema = {
    type: "object",
    required: ["layoutId"],
    properties: {
        layoutId: {
            type: "string",
            enum: [
                "centered-hero",
                "split-content",
                "stacked-modern",
                "minimal-header",
                "card-style",
                "banner-style",
                "grid-layout",
                "asymmetric",
            ],
        },
    },
    additionalProperties: false,
} as const;

// Stage 4: Color Output
export type PaletteId =
    | "vibrant-energy"
    | "calm-professional"
    | "warm-friendly"
    | "bold-modern"
    | "soft-pastel"
    | "earthy-natural"
    | "elegant-minimal"
    | "playful-bright"
    | "corporate-formal"
    | "creative-artistic";

export interface ColorOutput {
    paletteId: PaletteId;
}

export const ColorSchema = {
    type: "object",
    required: ["paletteId"],
    properties: {
        paletteId: {
            type: "string",
            enum: [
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
            ],
        },
    },
    additionalProperties: false,
} as const;

// Complete Pipeline Output
export interface PipelineOutput {
    content: ContentStructuringOutput;
    typography: TypographyOutput;
    layout: LayoutOutput;
    color: ColorOutput;
}

// Input types
export type Platform = "instagram" | "linkedin" | "twitter" | "facebook" | "general";
export type Tone =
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

export type ContentType =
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
