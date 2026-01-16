/**
 * Color Palette Mapping System
 * Maps palette IDs from AI output to actual color values
 */

import { ColorPalette } from "./template-renderer.types";

export const COLOR_PALETTES: Record<string, ColorPalette> = {
    "vibrant-energy": {
        paletteId: "vibrant-energy",
        name: "Vibrant Energy",
        colors: {
            primary: "#FF6B35",      // Bright orange-red
            secondary: "#F7931E",     // Golden orange
            accent: "#FFD23F",        // Bright yellow
            background: "#FFFFFF",    // White
            text: "#1A1A1A",         // Near black
            textSecondary: "#4A4A4A", // Dark gray
        },
    },
    "calm-professional": {
        paletteId: "calm-professional",
        name: "Calm Professional",
        colors: {
            primary: "#2563EB",       // Professional blue
            secondary: "#3B82F6",     // Lighter blue
            accent: "#60A5FA",        // Light blue accent
            background: "#FFFFFF",    // White
            text: "#1E293B",         // Dark slate
            textSecondary: "#64748B", // Medium slate
        },
    },
    "warm-friendly": {
        paletteId: "warm-friendly",
        name: "Warm Friendly",
        colors: {
            primary: "#F97316",       // Warm orange
            secondary: "#FB923C",     // Light orange
            accent: "#FED7AA",        // Peach
            background: "#FFF7ED",    // Warm white
            text: "#431407",         // Dark brown
            textSecondary: "#7C2D12", // Medium brown
        },
    },
    "bold-modern": {
        paletteId: "bold-modern",
        name: "Bold Modern",
        colors: {
            primary: "#000000",       // Black
            secondary: "#FFFFFF",      // White
            accent: "#FF0000",        // Red accent
            background: "#FFFFFF",    // White
            text: "#000000",         // Black
            textSecondary: "#666666", // Gray
        },
    },
    "soft-pastel": {
        paletteId: "soft-pastel",
        name: "Soft Pastel",
        colors: {
            primary: "#E879F9",       // Soft pink
            secondary: "#A78BFA",      // Soft purple
            accent: "#FBBF24",        // Soft yellow
            background: "#FDF4FF",    // Very light purple
            text: "#581C87",         // Dark purple
            textSecondary: "#7C3AED",  // Medium purple
        },
    },
    "earthy-natural": {
        paletteId: "earthy-natural",
        name: "Earthy Natural",
        colors: {
            primary: "#16A34A",       // Forest green
            secondary: "#22C55E",      // Green
            accent: "#84CC16",        // Lime
            background: "#F0FDF4",     // Light green
            text: "#14532D",         // Dark green
            textSecondary: "#166534", // Medium green
        },
    },
    "elegant-minimal": {
        paletteId: "elegant-minimal",
        name: "Elegant Minimal",
        colors: {
            primary: "#374151",       // Dark gray
            secondary: "#6B7280",     // Medium gray
            accent: "#9CA3AF",       // Light gray
            background: "#FFFFFF",    // White
            text: "#111827",         // Very dark gray
            textSecondary: "#4B5563", // Dark gray
        },
    },
    "playful-bright": {
        paletteId: "playful-bright",
        name: "Playful Bright",
        colors: {
            primary: "#EC4899",       // Bright pink
            secondary: "#8B5CF6",      // Purple
            accent: "#10B981",       // Green
            background: "#FFFFFF",    // White
            text: "#1F2937",         // Dark gray
            textSecondary: "#6B7280", // Medium gray
        },
    },
    "corporate-formal": {
        paletteId: "corporate-formal",
        name: "Corporate Formal",
        colors: {
            primary: "#1E40AF",       // Navy blue
            secondary: "#3B82F6",     // Blue
            accent: "#60A5FA",        // Light blue
            background: "#FFFFFF",    // White
            text: "#0F172A",         // Very dark blue
            textSecondary: "#475569", // Slate gray
        },
    },
    "creative-artistic": {
        paletteId: "creative-artistic",
        name: "Creative Artistic",
        colors: {
            primary: "#7C3AED",       // Purple
            secondary: "#EC4899",     // Pink
            accent: "#F59E0B",        // Amber
            background: "#F9FAFB",     // Light gray
            text: "#1F2937",         // Dark gray
            textSecondary: "#6B7280", // Medium gray
        },
    },
};

/**
 * Get color palette by ID
 */
export function getColorPalette(paletteId: string): ColorPalette {
    return COLOR_PALETTES[paletteId] || COLOR_PALETTES["calm-professional"];
}

/**
 * Get all available palette IDs
 */
export function getAvailablePaletteIds(): string[] {
    return Object.keys(COLOR_PALETTES);
}
