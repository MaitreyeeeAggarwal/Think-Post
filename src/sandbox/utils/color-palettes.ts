/**
 * Color palette definitions for sandbox
 */

export interface ColorPalette {
    paletteId: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        text: string;
        textSecondary: string;
    };
}

const PALETTES: Record<string, ColorPalette> = {
    "vibrant-energy": {
        paletteId: "vibrant-energy",
        colors: {
            primary: "#FF6B35",
            secondary: "#F7931E",
            accent: "#FFD23F",
            background: "#FFFFFF",
            text: "#1A1A1A",
            textSecondary: "#4A4A4A",
        },
    },
    "calm-professional": {
        paletteId: "calm-professional",
        colors: {
            primary: "#2563EB",
            secondary: "#3B82F6",
            accent: "#60A5FA",
            background: "#FFFFFF",
            text: "#1E293B",
            textSecondary: "#64748B",
        },
    },
    "warm-friendly": {
        paletteId: "warm-friendly",
        colors: {
            primary: "#F97316",
            secondary: "#FB923C",
            accent: "#FED7AA",
            background: "#FFF7ED",
            text: "#431407",
            textSecondary: "#7C2D12",
        },
    },
    "bold-modern": {
        paletteId: "bold-modern",
        colors: {
            primary: "#000000",
            secondary: "#FFFFFF",
            accent: "#FF0000",
            background: "#FFFFFF",
            text: "#000000",
            textSecondary: "#666666",
        },
    },
    "soft-pastel": {
        paletteId: "soft-pastel",
        colors: {
            primary: "#E879F9",
            secondary: "#A78BFA",
            accent: "#FBBF24",
            background: "#FDF4FF",
            text: "#581C87",
            textSecondary: "#7C3AED",
        },
    },
    "earthy-natural": {
        paletteId: "earthy-natural",
        colors: {
            primary: "#16A34A",
            secondary: "#22C55E",
            accent: "#84CC16",
            background: "#F0FDF4",
            text: "#14532D",
            textSecondary: "#166534",
        },
    },
    "elegant-minimal": {
        paletteId: "elegant-minimal",
        colors: {
            primary: "#374151",
            secondary: "#6B7280",
            accent: "#9CA3AF",
            background: "#FFFFFF",
            text: "#111827",
            textSecondary: "#4B5563",
        },
    },
    "playful-bright": {
        paletteId: "playful-bright",
        colors: {
            primary: "#EC4899",
            secondary: "#8B5CF6",
            accent: "#10B981",
            background: "#FFFFFF",
            text: "#1F2937",
            textSecondary: "#6B7280",
        },
    },
    "corporate-formal": {
        paletteId: "corporate-formal",
        colors: {
            primary: "#1E40AF",
            secondary: "#3B82F6",
            accent: "#60A5FA",
            background: "#FFFFFF",
            text: "#0F172A",
            textSecondary: "#475569",
        },
    },
    "creative-artistic": {
        paletteId: "creative-artistic",
        colors: {
            primary: "#7C3AED",
            secondary: "#EC4899",
            accent: "#F59E0B",
            background: "#F9FAFB",
            text: "#1F2937",
            textSecondary: "#6B7280",
        },
    },
};

export function getColorPalette(paletteId: string): ColorPalette {
    return PALETTES[paletteId] || PALETTES["calm-professional"];
}
