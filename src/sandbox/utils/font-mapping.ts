/**
 * Font mapping for sandbox
 */

export function getFontFamily(aiFontFamily: string): string {
    const fontMap: Record<string, string> = {
        "sans-serif-modern": "Inter",
        "sans-serif-classic": "Helvetica Neue",
        "serif-elegant": "Playfair Display",
        "serif-traditional": "Georgia",
        "display-bold": "Montserrat",
        "script-casual": "Dancing Script",
        "monospace": "Courier New",
    };
    
    return fontMap[aiFontFamily] || "Inter";
}
