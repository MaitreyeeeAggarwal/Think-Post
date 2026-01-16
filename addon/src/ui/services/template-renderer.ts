/**
 * Template Renderer
 * Deterministic template rendering system
 * 
 * This system takes AI-generated template specifications and renders them
 * using predefined layouts, font mappings, and color palettes.
 * 
 * NO AI is used in this rendering process - it's purely deterministic.
 */

import { TemplateSchema, RenderedTemplate, RenderedRegion } from "./template-renderer.types";
import { getLayoutDefinition } from "./layouts";
import { getFontFamily, getFontWeight, getSpacingMultiplier } from "./font-mapping";
import { getColorPalette } from "./color-palettes";

/**
 * Render a template from AI-generated specifications
 */
export function renderTemplate(schema: TemplateSchema): RenderedTemplate | null {
    // Get layout definition
    const layout = getLayoutDefinition(schema.layoutId);
    if (!layout) {
        console.warn(`Layout ${schema.layoutId} not found, using default`);
        return null;
    }

    // Get color palette
    const palette = getColorPalette(schema.color.paletteId);

    // Get font mappings
    const fontFamily = getFontFamily(schema.typography.fontFamily);
    const fontWeight = getFontWeight(schema.typography.fontWeight);
    const spacingMultiplier = getSpacingMultiplier(schema.typography.spacing);

    // Render regions
    const renderedRegions: RenderedRegion[] = layout.structure.regions.map((region) => {
        // Get content for this region type
        let content = "";
        switch (region.type) {
            case "heading":
                content = schema.content.heading || "";
                break;
            case "subheading":
                content = schema.content.subheading || "";
                break;
            case "body":
                content = schema.content.body || "";
                break;
            case "footer":
                content = schema.content.footer || "";
                break;
            default:
                content = "";
        }

        // Truncate content if it exceeds max lines
        content = truncateToMaxLines(content, region.style.maxLines || 999);

        // Determine text color based on region type
        let textColor = palette.colors.text;
        if (region.type === "heading") {
            textColor = palette.colors.text;
        } else if (region.type === "subheading") {
            textColor = palette.colors.textSecondary;
        } else if (region.type === "footer") {
            textColor = palette.colors.textSecondary;
        }

        // Apply spacing multiplier to font size and line height
        const fontSize = region.style.fontSize * spacingMultiplier;
        const lineHeight = region.style.lineHeight;

        return {
            ...region,
            content,
            computedStyles: {
                fontFamily,
                fontSize,
                fontWeight,
                color: textColor,
                textAlign: region.style.textAlign,
                lineHeight,
            },
        };
    });

    return {
        layout,
        content: schema.content,
        styles: {
            fontFamily,
            fontWeight,
            colors: palette.colors,
            spacing: spacingMultiplier,
        },
        regions: renderedRegions,
    };
}

/**
 * Truncate text to fit within max lines
 */
function truncateToMaxLines(text: string, maxLines: number): string {
    if (maxLines === 999) return text; // No limit

    const lines = text.split("\n");
    if (lines.length <= maxLines) return text;

    return lines.slice(0, maxLines).join("\n");
}

/**
 * Generate CSS styles for a rendered template
 */
export function generateTemplateCSS(rendered: RenderedTemplate): string {
    const { styles, regions } = rendered;
    const { colors } = styles;

    let css = `
        .think-post-template {
            width: ${rendered.layout.defaultDimensions.width}px;
            height: ${rendered.layout.defaultDimensions.height}px;
            background-color: ${colors.background};
            position: relative;
            overflow: hidden;
        }
    `;

    regions.forEach((region) => {
        const { id, position, computedStyles } = region;
        css += `
        .think-post-region-${id} {
            position: absolute;
            left: ${position.x}px;
            top: ${position.y}px;
            width: ${position.width}px;
            height: ${position.height}px;
            font-family: ${computedStyles.fontFamily};
            font-size: ${computedStyles.fontSize}px;
            font-weight: ${computedStyles.fontWeight};
            color: ${computedStyles.color};
            text-align: ${computedStyles.textAlign};
            line-height: ${computedStyles.lineHeight};
            white-space: pre-wrap;
            word-wrap: break-word;
        }
        `;
    });

    return css;
}

/**
 * Generate HTML structure for a rendered template
 */
export function generateTemplateHTML(rendered: RenderedTemplate): string {
    const { regions } = rendered;

    let html = '<div class="think-post-template">\n';

    regions.forEach((region) => {
        if (region.content.trim()) {
            html += `    <div class="think-post-region-${region.id}">${escapeHtml(region.content)}</div>\n`;
        }
    });

    html += "</div>";

    return html;
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text: string): string {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}
