/**
 * Template Rendering System Types
 * Defines the structure for deterministic template rendering
 */

export interface TemplateSchema {
    layoutId: string;
    content: {
        heading?: string;
        subheading?: string;
        body?: string;
        footer?: string;
    };
    typography: {
        fontFamily: string;
        fontWeight: string;
        spacing: string;
    };
    color: {
        paletteId: string;
    };
    dimensions: {
        width: number;
        height: number;
    };
}

export interface LayoutDefinition {
    id: string;
    name: string;
    description: string;
    structure: LayoutStructure;
    defaultDimensions: {
        width: number;
        height: number;
    };
}

export interface LayoutStructure {
    type: "quote" | "educational" | "story" | "centered-hero" | "split-content" | "stacked-modern" | "minimal-header" | "card-style" | "banner-style" | "grid-layout" | "asymmetric";
    regions: LayoutRegion[];
    spacing: {
        padding: number;
        gap: number;
    };
}

export interface LayoutRegion {
    id: string;
    type: "heading" | "subheading" | "body" | "footer" | "decoration";
    position: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    style: {
        fontSize: number;
        lineHeight: number;
        textAlign: "left" | "center" | "right" | "justify";
        maxLines?: number;
    };
}

export interface FontMapping {
    fontFamily: string;
    cssFontFamily: string;
    fallback: string[];
}

export interface ColorPalette {
    paletteId: string;
    name: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        text: string;
        textSecondary: string;
    };
}

export interface RenderedTemplate {
    layout: LayoutDefinition;
    content: TemplateSchema["content"];
    styles: {
        fontFamily: string;
        fontWeight: number;
        colors: ColorPalette["colors"];
        spacing: number;
    };
    regions: RenderedRegion[];
}

export interface RenderedRegion extends LayoutRegion {
    content: string;
    computedStyles: {
        fontFamily: string;
        fontSize: number;
        fontWeight: number;
        color: string;
        textAlign: string;
        lineHeight: number;
    };
}
