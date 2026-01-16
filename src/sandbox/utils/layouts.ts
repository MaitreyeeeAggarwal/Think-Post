/**
 * Layout definitions for sandbox
 * Simplified version for canvas insertion
 */

export interface LayoutDefinition {
    id: string;
    structure: {
        regions: Array<{
            id: string;
            type: "heading" | "subheading" | "body" | "footer";
            position: { x: number; y: number; width: number; height: number };
            style: {
                fontSize: number;
                lineHeight: number;
                textAlign: "left" | "center" | "right" | "justify";
            };
        }>;
    };
}

const LAYOUTS: Record<string, LayoutDefinition> = {
    "centered-hero": {
        id: "centered-hero",
        structure: {
            regions: [
                {
                    id: "heading",
                    type: "heading",
                    position: { x: 80, y: 300, width: 920, height: 200 },
                    style: { fontSize: 72, lineHeight: 1.2, textAlign: "center" },
                },
                {
                    id: "subheading",
                    type: "subheading",
                    position: { x: 80, y: 520, width: 920, height: 100 },
                    style: { fontSize: 32, lineHeight: 1.3, textAlign: "center" },
                },
                {
                    id: "body",
                    type: "body",
                    position: { x: 200, y: 650, width: 680, height: 250 },
                    style: { fontSize: 24, lineHeight: 1.5, textAlign: "center" },
                },
                {
                    id: "footer",
                    type: "footer",
                    position: { x: 80, y: 950, width: 920, height: 50 },
                    style: { fontSize: 18, lineHeight: 1.4, textAlign: "center" },
                },
            ],
        },
    },
    "stacked-modern": {
        id: "stacked-modern",
        structure: {
            regions: [
                {
                    id: "heading",
                    type: "heading",
                    position: { x: 60, y: 100, width: 960, height: 150 },
                    style: { fontSize: 56, lineHeight: 1.2, textAlign: "left" },
                },
                {
                    id: "subheading",
                    type: "subheading",
                    position: { x: 60, y: 280, width: 960, height: 80 },
                    style: { fontSize: 28, lineHeight: 1.3, textAlign: "left" },
                },
                {
                    id: "body",
                    type: "body",
                    position: { x: 60, y: 380, width: 960, height: 550 },
                    style: { fontSize: 24, lineHeight: 1.6, textAlign: "left" },
                },
                {
                    id: "footer",
                    type: "footer",
                    position: { x: 60, y: 960, width: 960, height: 50 },
                    style: { fontSize: 18, lineHeight: 1.4, textAlign: "left" },
                },
            ],
        },
    },
    "split-content": {
        id: "split-content",
        structure: {
            regions: [
                {
                    id: "heading",
                    type: "heading",
                    position: { x: 60, y: 200, width: 450, height: 300 },
                    style: { fontSize: 64, lineHeight: 1.2, textAlign: "left" },
                },
                {
                    id: "subheading",
                    type: "subheading",
                    position: { x: 60, y: 520, width: 450, height: 100 },
                    style: { fontSize: 28, lineHeight: 1.3, textAlign: "left" },
                },
                {
                    id: "body",
                    type: "body",
                    position: { x: 570, y: 200, width: 450, height: 700 },
                    style: { fontSize: 22, lineHeight: 1.6, textAlign: "left" },
                },
                {
                    id: "footer",
                    type: "footer",
                    position: { x: 60, y: 980, width: 960, height: 50 },
                    style: { fontSize: 16, lineHeight: 1.4, textAlign: "left" },
                },
            ],
        },
    },
    "minimal-header": {
        id: "minimal-header",
        structure: {
            regions: [
                {
                    id: "heading",
                    type: "heading",
                    position: { x: 60, y: 60, width: 960, height: 80 },
                    style: { fontSize: 36, lineHeight: 1.2, textAlign: "left" },
                },
                {
                    id: "body",
                    type: "body",
                    position: { x: 60, y: 180, width: 960, height: 800 },
                    style: { fontSize: 26, lineHeight: 1.7, textAlign: "left" },
                },
                {
                    id: "footer",
                    type: "footer",
                    position: { x: 60, y: 1020, width: 960, height: 40 },
                    style: { fontSize: 16, lineHeight: 1.4, textAlign: "left" },
                },
            ],
        },
    },
    "card-style": {
        id: "card-style",
        structure: {
            regions: [
                {
                    id: "heading",
                    type: "heading",
                    position: { x: 100, y: 200, width: 880, height: 120 },
                    style: { fontSize: 48, lineHeight: 1.2, textAlign: "center" },
                },
                {
                    id: "subheading",
                    type: "subheading",
                    position: { x: 100, y: 345, width: 880, height: 60 },
                    style: { fontSize: 24, lineHeight: 1.3, textAlign: "center" },
                },
                {
                    id: "body",
                    type: "body",
                    position: { x: 150, y: 430, width: 780, height: 450 },
                    style: { fontSize: 22, lineHeight: 1.6, textAlign: "center" },
                },
                {
                    id: "footer",
                    type: "footer",
                    position: { x: 100, y: 920, width: 880, height: 50 },
                    style: { fontSize: 18, lineHeight: 1.4, textAlign: "center" },
                },
            ],
        },
    },
    "banner-style": {
        id: "banner-style",
        structure: {
            regions: [
                {
                    id: "heading",
                    type: "heading",
                    position: { x: 100, y: 350, width: 880, height: 180 },
                    style: { fontSize: 80, lineHeight: 1.1, textAlign: "center" },
                },
                {
                    id: "subheading",
                    type: "subheading",
                    position: { x: 100, y: 560, width: 880, height: 100 },
                    style: { fontSize: 36, lineHeight: 1.3, textAlign: "center" },
                },
                {
                    id: "body",
                    type: "body",
                    position: { x: 150, y: 680, width: 780, height: 200 },
                    style: { fontSize: 24, lineHeight: 1.5, textAlign: "center" },
                },
                {
                    id: "footer",
                    type: "footer",
                    position: { x: 100, y: 920, width: 880, height: 50 },
                    style: { fontSize: 20, lineHeight: 1.4, textAlign: "center" },
                },
            ],
        },
    },
};

export function getLayoutDefinition(layoutId: string): LayoutDefinition | null {
    return LAYOUTS[layoutId] || LAYOUTS["stacked-modern"];
}
