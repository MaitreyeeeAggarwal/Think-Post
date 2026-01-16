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
    };
}

export interface TemplateMetadata {
    processingTimeMs: number;
    platform: string;
    tone: string;
    contentType: string;
}
