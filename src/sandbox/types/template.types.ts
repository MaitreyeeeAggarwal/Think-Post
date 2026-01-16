/**
 * Template types for sandbox
 * These types must match the UI types but are defined separately
 * since sandbox and UI run in separate runtimes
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
