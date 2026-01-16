/**
 * Font Mapping System
 * Maps typography AI output to actual CSS font families
 */

import { FontMapping } from "./template-renderer.types";

export const FONT_MAPPINGS: Record<string, FontMapping> = {
    "sans-serif-modern": {
        fontFamily: "sans-serif-modern",
        cssFontFamily: "Inter, -apple-system, BlinkMacSystemFont",
        fallback: ["Segoe UI", "Roboto", "Helvetica Neue", "Arial", "sans-serif"],
    },
    "sans-serif-classic": {
        fontFamily: "sans-serif-classic",
        cssFontFamily: "Helvetica Neue, Helvetica",
        fallback: ["Arial", "sans-serif"],
    },
    "serif-elegant": {
        fontFamily: "serif-elegant",
        cssFontFamily: "Playfair Display, Georgia",
        fallback: ["Times New Roman", "serif"],
    },
    "serif-traditional": {
        fontFamily: "serif-traditional",
        cssFontFamily: "Georgia, Times New Roman",
        fallback: ["serif"],
    },
    "display-bold": {
        fontFamily: "display-bold",
        cssFontFamily: "Montserrat, Impact",
        fallback: ["Arial Black", "sans-serif"],
    },
    "script-casual": {
        fontFamily: "script-casual",
        cssFontFamily: "Dancing Script, Brush Script MT",
        fallback: ["cursive"],
    },
    "monospace": {
        fontFamily: "monospace",
        cssFontFamily: "Courier New, Courier",
        fallback: ["monospace"],
    },
};

/**
 * Font weight mapping from AI output to CSS values
 */
export const FONT_WEIGHT_MAP: Record<string, number> = {
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
};

/**
 * Get CSS font family string from AI typography output
 */
export function getFontFamily(aiFontFamily: string): string {
    const mapping = FONT_MAPPINGS[aiFontFamily];
    if (!mapping) {
        // Fallback to modern sans-serif
        return FONT_MAPPINGS["sans-serif-modern"].cssFontFamily;
    }
    
    return `${mapping.cssFontFamily}, ${mapping.fallback.join(", ")}`;
}

/**
 * Get CSS font weight number from AI typography output
 */
export function getFontWeight(aiFontWeight: string): number {
    return FONT_WEIGHT_MAP[aiFontWeight] || 400;
}

/**
 * Get spacing multiplier from AI typography output
 */
export function getSpacingMultiplier(aiSpacing: string): number {
    const spacingMap: Record<string, number> = {
        compact: 0.8,
        comfortable: 1.0,
        spacious: 1.3,
    };
    
    return spacingMap[aiSpacing] || 1.0;
}
