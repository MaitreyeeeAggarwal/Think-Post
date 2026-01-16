/**
 * Predefined Layout Definitions
 * Deterministic layout structures for template rendering
 */

import { LayoutDefinition } from "./template-renderer.types";

export const LAYOUT_DEFINITIONS: Record<string, LayoutDefinition> = {
    "centered-hero": {
        id: "centered-hero",
        name: "Centered Hero",
        description: "Centered layout with large heading, minimal body - best for announcements, quotes",
        defaultDimensions: { width: 1080, height: 1080 },
        structure: {
            type: "centered-hero",
            spacing: { padding: 80, gap: 40 },
            regions: [
                {
                    id: "heading",
                    type: "heading",
                    position: { x: 80, y: 300, width: 920, height: 200 },
                    style: {
                        fontSize: 72,
                        lineHeight: 1.2,
                        textAlign: "center",
                        maxLines: 3,
                    },
                },
                {
                    id: "subheading",
                    type: "subheading",
                    position: { x: 80, y: 520, width: 920, height: 100 },
                    style: {
                        fontSize: 32,
                        lineHeight: 1.3,
                        textAlign: "center",
                        maxLines: 2,
                    },
                },
                {
                    id: "body",
                    type: "body",
                    position: { x: 200, y: 650, width: 680, height: 250 },
                    style: {
                        fontSize: 24,
                        lineHeight: 1.5,
                        textAlign: "center",
                        maxLines: 6,
                    },
                },
                {
                    id: "footer",
                    type: "footer",
                    position: { x: 80, y: 950, width: 920, height: 50 },
                    style: {
                        fontSize: 18,
                        lineHeight: 1.4,
                        textAlign: "center",
                        maxLines: 1,
                    },
                },
            ],
        },
    },

    "split-content": {
        id: "split-content",
        name: "Split Content",
        description: "Two-column split, heading left, body right - best for articles, stories",
        defaultDimensions: { width: 1080, height: 1080 },
        structure: {
            type: "split-content",
            spacing: { padding: 60, gap: 30 },
            regions: [
                {
                    id: "heading",
                    type: "heading",
                    position: { x: 60, y: 200, width: 450, height: 300 },
                    style: {
                        fontSize: 64,
                        lineHeight: 1.2,
                        textAlign: "left",
                        maxLines: 4,
                    },
                },
                {
                    id: "subheading",
                    type: "subheading",
                    position: { x: 60, y: 520, width: 450, height: 100 },
                    style: {
                        fontSize: 28,
                        lineHeight: 1.3,
                        textAlign: "left",
                        maxLines: 2,
                    },
                },
                {
                    id: "body",
                    type: "body",
                    position: { x: 570, y: 200, width: 450, height: 700 },
                    style: {
                        fontSize: 22,
                        lineHeight: 1.6,
                        textAlign: "left",
                        maxLines: 20,
                    },
                },
                {
                    id: "footer",
                    type: "footer",
                    position: { x: 60, y: 980, width: 960, height: 50 },
                    style: {
                        fontSize: 16,
                        lineHeight: 1.4,
                        textAlign: "left",
                        maxLines: 1,
                    },
                },
            ],
        },
    },

    "stacked-modern": {
        id: "stacked-modern",
        name: "Stacked Modern",
        description: "Vertical stack, all elements - best for general posts, updates",
        defaultDimensions: { width: 1080, height: 1080 },
        structure: {
            type: "stacked-modern",
            spacing: { padding: 60, gap: 30 },
            regions: [
                {
                    id: "heading",
                    type: "heading",
                    position: { x: 60, y: 100, width: 960, height: 150 },
                    style: {
                        fontSize: 56,
                        lineHeight: 1.2,
                        textAlign: "left",
                        maxLines: 2,
                    },
                },
                {
                    id: "subheading",
                    type: "subheading",
                    position: { x: 60, y: 280, width: 960, height: 80 },
                    style: {
                        fontSize: 28,
                        lineHeight: 1.3,
                        textAlign: "left",
                        maxLines: 2,
                    },
                },
                {
                    id: "body",
                    type: "body",
                    position: { x: 60, y: 380, width: 960, height: 550 },
                    style: {
                        fontSize: 24,
                        lineHeight: 1.6,
                        textAlign: "left",
                        maxLines: 15,
                    },
                },
                {
                    id: "footer",
                    type: "footer",
                    position: { x: 60, y: 960, width: 960, height: 50 },
                    style: {
                        fontSize: 18,
                        lineHeight: 1.4,
                        textAlign: "left",
                        maxLines: 1,
                    },
                },
            ],
        },
    },

    "minimal-header": {
        id: "minimal-header",
        name: "Minimal Header",
        description: "Small header, large body - best for long-form content",
        defaultDimensions: { width: 1080, height: 1080 },
        structure: {
            type: "minimal-header",
            spacing: { padding: 60, gap: 20 },
            regions: [
                {
                    id: "heading",
                    type: "heading",
                    position: { x: 60, y: 60, width: 960, height: 80 },
                    style: {
                        fontSize: 36,
                        lineHeight: 1.2,
                        textAlign: "left",
                        maxLines: 1,
                    },
                },
                {
                    id: "body",
                    type: "body",
                    position: { x: 60, y: 180, width: 960, height: 800 },
                    style: {
                        fontSize: 26,
                        lineHeight: 1.7,
                        textAlign: "left",
                        maxLines: 25,
                    },
                },
                {
                    id: "footer",
                    type: "footer",
                    position: { x: 60, y: 1020, width: 960, height: 40 },
                    style: {
                        fontSize: 16,
                        lineHeight: 1.4,
                        textAlign: "left",
                        maxLines: 1,
                    },
                },
            ],
        },
    },

    "card-style": {
        id: "card-style",
        name: "Card Style",
        description: "Contained card layout - best for product posts, features",
        defaultDimensions: { width: 1080, height: 1080 },
        structure: {
            type: "card-style",
            spacing: { padding: 80, gap: 25 },
            regions: [
                {
                    id: "heading",
                    type: "heading",
                    position: { x: 100, y: 200, width: 880, height: 120 },
                    style: {
                        fontSize: 48,
                        lineHeight: 1.2,
                        textAlign: "center",
                        maxLines: 2,
                    },
                },
                {
                    id: "subheading",
                    type: "subheading",
                    position: { x: 100, y: 345, width: 880, height: 60 },
                    style: {
                        fontSize: 24,
                        lineHeight: 1.3,
                        textAlign: "center",
                        maxLines: 1,
                    },
                },
                {
                    id: "body",
                    type: "body",
                    position: { x: 150, y: 430, width: 780, height: 450 },
                    style: {
                        fontSize: 22,
                        lineHeight: 1.6,
                        textAlign: "center",
                        maxLines: 12,
                    },
                },
                {
                    id: "footer",
                    type: "footer",
                    position: { x: 100, y: 920, width: 880, height: 50 },
                    style: {
                        fontSize: 18,
                        lineHeight: 1.4,
                        textAlign: "center",
                        maxLines: 1,
                    },
                },
            ],
        },
    },

    "banner-style": {
        id: "banner-style",
        name: "Banner Style",
        description: "Wide banner with overlay text - best for promotions, events",
        defaultDimensions: { width: 1080, height: 1080 },
        structure: {
            type: "banner-style",
            spacing: { padding: 0, gap: 20 },
            regions: [
                {
                    id: "heading",
                    type: "heading",
                    position: { x: 100, y: 350, width: 880, height: 180 },
                    style: {
                        fontSize: 80,
                        lineHeight: 1.1,
                        textAlign: "center",
                        maxLines: 2,
                    },
                },
                {
                    id: "subheading",
                    type: "subheading",
                    position: { x: 100, y: 560, width: 880, height: 100 },
                    style: {
                        fontSize: 36,
                        lineHeight: 1.3,
                        textAlign: "center",
                        maxLines: 2,
                    },
                },
                {
                    id: "body",
                    type: "body",
                    position: { x: 150, y: 680, width: 780, height: 200 },
                    style: {
                        fontSize: 24,
                        lineHeight: 1.5,
                        textAlign: "center",
                        maxLines: 4,
                    },
                },
                {
                    id: "footer",
                    type: "footer",
                    position: { x: 100, y: 920, width: 880, height: 50 },
                    style: {
                        fontSize: 20,
                        lineHeight: 1.4,
                        textAlign: "center",
                        maxLines: 1,
                    },
                },
            ],
        },
    },
};

/**
 * Get layout definition by ID
 */
export function getLayoutDefinition(layoutId: string): LayoutDefinition | null {
    return LAYOUT_DEFINITIONS[layoutId] || null;
}

/**
 * Get all available layout IDs
 */
export function getAvailableLayoutIds(): string[] {
    return Object.keys(LAYOUT_DEFINITIONS);
}
