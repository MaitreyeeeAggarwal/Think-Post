/**
 * Canvas Insertion Utilities
 * Helper functions for inserting Think Post templates into Adobe Express canvas
 */


import { editor, fonts, constants } from "express-document-sdk";
import { GeneratedTemplate } from "../types/template.types";
import { getLayoutDefinition } from "./layouts";
import { getColorPalette } from "./color-palettes";
import { getFontFamily } from "./font-mapping";


/**
 * Convert hex color string to Adobe Express Color format
 */
function hexToColor(hex: string): { red: number; green: number; blue: number; alpha: number } {
    // Remove # if present
    hex = hex.replace("#", "");
    
    // Parse hex to RGB
    const r = parseInt(hex.substring(0, 2), 16) / 255;
    const g = parseInt(hex.substring(2, 4), 16) / 255;
    const b = parseInt(hex.substring(4, 6), 16) / 255;
    const a = hex.length === 8 ? parseInt(hex.substring(6, 8), 16) / 255 : 1;
    
    return { red: r, green: g, blue: b, alpha: a };
}

/**
 * Find an available font by family name
 * Tries to match the font family name and returns the first available font
 */
async function findAvailableFont(fontFamilyName: string): Promise<any> {
    try {
        // Common font PostScript name mappings
        const fontMappings: Record<string, string[]> = {
            "Inter": ["Inter-Regular", "Inter-Medium", "Inter-Bold"],
            "Montserrat": ["Montserrat-Regular", "Montserrat-Medium", "Montserrat-Bold"],
            "Playfair Display": ["PlayfairDisplay-Regular", "PlayfairDisplay-Bold"],
            "Dancing Script": ["DancingScript-Regular", "DancingScript-Bold"],
            "Georgia": ["Georgia", "Georgia-Bold"],
            "Helvetica Neue": ["HelveticaNeue", "HelveticaNeue-Bold"],
            "Arial": ["ArialMT", "Arial-BoldMT"],
            "Courier New": ["CourierNewPSMT", "CourierNewPS-BoldMT"],
        };

        // Try to find font by PostScript name
        const possibleNames = fontMappings[fontFamilyName] || [fontFamilyName];
        
        for (const postscriptName of possibleNames) {
            const font = await fonts.fromPostscriptName(postscriptName);
            if (font) {
                return font;
            }
        }

        // Fallback: try common system fonts
        const fallbackFonts = ["ArialMT", "HelveticaNeue", "TimesNewRomanPSMT"];
        for (const postscriptName of fallbackFonts) {
            const font = await fonts.fromPostscriptName(postscriptName);
            if (font) {
                return font;
            }
        }

        // If no font found, return undefined (will use default)
        return undefined;
    } catch (error) {
        console.warn("Error finding font:", error);
        return undefined;
    }
}

/**
 * Insert Think Post template into Adobe Express canvas
 */
export async function insertTemplateIntoCanvas(
    template: GeneratedTemplate
): Promise<{ success: boolean; error?: string; insertedElements?: number }> {
    try {
        const layout = getLayoutDefinition(template.layout.layoutId);
        if (!layout) {
            return {
                success: false,
                error: `Layout ${template.layout.layoutId} not found`,
            };
        }

        const palette = getColorPalette(template.color.paletteId);
        const insertionParent = editor.context.insertionParent;
        const insertedElements: any[] = [];

        // Process each region in the layout
        for (const region of layout.structure.regions) {
            // Get content for this region
            let content = "";
            switch (region.type) {
                case "heading":
                    content = template.content.heading || "";
                    break;
                case "subheading":
                    content = template.content.subheading || "";
                    break;
                case "body":
                    content = template.content.body || "";
                    break;
                case "footer":
                    content = template.content.footer || "";
                    break;
                default:
                    continue; // Skip decoration regions for now
            }

            // Skip empty content
            if (!content.trim()) {
                continue;
            }

            // Create text node
            const textNode = editor.createText(content);

            // Set text layout (auto-height for most cases)
            textNode.layout = {
                type: constants.TextLayout.autoHeight,
                width: region.position.width,
            };
            
            // Position the text node
            textNode.setPositionInParent(
                { x: region.position.x, y: region.position.y },
                { x: 0, y: 0 }
            );

            // Apply text alignment
            const alignmentMap: Record<string, any> = {
                left: 1, // TextAlignment.left
                center: 3, // TextAlignment.center
                right: 2, // TextAlignment.right
                justify: 4, // TextAlignment.justifyLeft
            };
            textNode.textAlignment = alignmentMap[region.style.textAlign] || 1;

            // Get font family from mapping
            const cssFontFamily = getFontFamily(template.typography.fontFamily);
            // Extract first font name (before comma)
            const primaryFontName = cssFontFamily.split(",")[0].trim();

            // Find and apply font
            try {
                const font = await findAvailableFont(primaryFontName);
                if (font) {
                    // Apply font to entire text
                    textNode.fullContent.applyCharacterStyles(
                        {
                            font: font,
                            fontSize: region.style.fontSize,
                            color: hexToColor(
                                region.type === "heading"
                                    ? palette.colors.text
                                    : region.type === "subheading" || region.type === "footer"
                                    ? palette.colors.textSecondary
                                    : palette.colors.text
                            ),
                        },
                        { start: 0, length: content.length }
                    );
                } else {
                    // Fallback: apply styles without font
                    textNode.fullContent.applyCharacterStyles(
                        {
                            fontSize: region.style.fontSize,
                            color: hexToColor(
                                region.type === "heading"
                                    ? palette.colors.text
                                    : region.type === "subheading" || region.type === "footer"
                                    ? palette.colors.textSecondary
                                    : palette.colors.text
                            ),
                        },
                        { start: 0, length: content.length }
                    );
                }
            } catch (fontError) {
                console.warn("Error applying font, using defaults:", fontError);
                // Apply styles without font as fallback
                textNode.fullContent.applyCharacterStyles(
                    {
                        fontSize: region.style.fontSize,
                        color: hexToColor(
                            region.type === "heading"
                                ? palette.colors.text
                                : region.type === "subheading" || region.type === "footer"
                                ? palette.colors.textSecondary
                                : palette.colors.text
                        ),
                    },
                    { start: 0, length: content.length }
                );
            }

            // Apply line spacing
            textNode.fullContent.applyParagraphStyles({
                lineSpacing: region.style.lineHeight,
            });

            // Add to insertion parent
            insertionParent.children.append(textNode);
            insertedElements.push(textNode);
        }

        // Optionally set artboard background color
        try {
            const artboard = insertionParent as any;
            if (artboard.fill !== undefined) {
                const bgColor = hexToColor(palette.colors.background);
                const bgFill = editor.makeColorFill(bgColor);
                artboard.fill = bgFill;
            }
        } catch (bgError) {
            // Background setting is optional, continue if it fails
            console.warn("Could not set background color:", bgError);
        }

        return {
            success: true,
            insertedElements: insertedElements.length,
        };
    } catch (error: any) {
        console.error("Error inserting template into canvas:", error);
        return {
            success: false,
            error: error.message || "Failed to insert template into canvas",
        };
    }
}
