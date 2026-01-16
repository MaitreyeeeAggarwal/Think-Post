import React, { useState } from "react";
import { Button } from "@swc-react/button";
import { Theme } from "@swc-react/theme";
import { AddOnSDKAPI } from "https://new.express.adobe.com/static/add-on-sdk/sdk.js";
import { generateTemplate, GenerateTemplateRequest, generateCopy, GenerateCopyRequest } from "../services/api.service";
import { GeneratedTemplate, TemplateMetadata } from "../types/app.types";
import "./App.css";

// Import logo - fallback to empty string if file doesn't exist
let logoImage: string;
try {
    logoImage = require("../assets/images/logo.png");
} catch {
    logoImage = "";
}

interface AppProps {
    addOnUISdk: AddOnSDKAPI;
    sandboxProxy: any;
}

type Platform = "instagram" | "linkedin" | "twitter" | "facebook" | "general";
type Style = "professional" | "business" | "friendly" | "casual" | "energetic" | "exciting" | "calm" | "peaceful" | "bold" | "dramatic" | "elegant" | "sophisticated" | "natural" | "organic" | "creative" | "artistic" | "minimal" | "clean";

const PLATFORMS: { value: Platform; label: string }[] = [
    { value: "general", label: "General" },
    { value: "instagram", label: "Instagram" },
    { value: "linkedin", label: "LinkedIn" },
    { value: "twitter", label: "Twitter" },
    { value: "facebook", label: "Facebook" },
];

const STYLES: { value: Style; label: string }[] = [
    { value: "professional", label: "Professional" },
    { value: "business", label: "Business" },
    { value: "friendly", label: "Friendly" },
    { value: "casual", label: "Casual" },
    { value: "energetic", label: "Energetic" },
    { value: "exciting", label: "Exciting" },
    { value: "calm", label: "Calm" },
    { value: "peaceful", label: "Peaceful" },
    { value: "bold", label: "Bold" },
    { value: "dramatic", label: "Dramatic" },
    { value: "elegant", label: "Elegant" },
    { value: "sophisticated", label: "Sophisticated" },
    { value: "natural", label: "Natural" },
    { value: "organic", label: "Organic" },
    { value: "creative", label: "Creative" },
    { value: "artistic", label: "Artistic" },
    { value: "minimal", label: "Minimal" },
    { value: "clean", label: "Clean" },
];

const App: React.FC<AppProps> = ({ addOnUISdk, sandboxProxy }) => {
    const [input, setInput] = useState<string>("");
    const [selectedPlatform, setSelectedPlatform] = useState<Platform>("general");
    const [selectedStyle, setSelectedStyle] = useState<Style>("professional");
    const [loading, setLoading] = useState<boolean>(false);
    const [inserting, setInserting] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [template, setTemplate] = useState<GeneratedTemplate | null>(null);
    const [metadata, setMetadata] = useState<TemplateMetadata | null>(null);
    const [previewText, setPreviewText] = useState<string>("");

    const formatPreviewText = (template: GeneratedTemplate): string => {
        const parts: string[] = [];
        if (template.content.heading) parts.push(template.content.heading);
        if (template.content.subheading) parts.push(template.content.subheading);
        if (template.content.body) parts.push(template.content.body);
        if (template.content.footer) parts.push(template.content.footer);
        return parts.join("\n\n");
    };

    const handleGenerate = async () => {
        if (!input.trim()) {
            setError("Please enter some content");
            return;
        }

        setLoading(true);
        setError(null);
        setPreviewText("");

        try {
            const request: GenerateTemplateRequest = {
                rawText: input.trim(),
                platform: selectedPlatform,
                tone: selectedStyle,
                contentType: "general",
                mode: "generate", // Explicitly set generate mode
            };

            const response = await generateTemplate(request, "generate");
            
            setTemplate(response.template);
            setMetadata(response.metadata);
            setPreviewText(formatPreviewText(response.template));
            
            console.log("Generated template:", response.template);
            console.log("Processing time:", response.metadata.processingTimeMs, "ms");
            if (response.metadata.source) {
                console.log("Source:", response.metadata.source);
            }
            
        } catch (err: any) {
            console.error("Generate template failed:", err);
            setError(err.message || "Failed to generate content. Please try again.");
            setTemplate(null);
            setMetadata(null);
            setPreviewText("");
        } finally {
            setLoading(false);
        }
    };

    const handleRethink = async () => {
        if (!input.trim()) {
            setError("Please enter some content");
            return;
        }

        setLoading(true);
        setError(null);
        // Keep preview text visible during rethink

        try {
            // First, generate new copy variation for placeholders
            const copyRequest: GenerateCopyRequest = {
                rawText: input.trim(),
                platform: selectedPlatform,
                style: selectedStyle,
                tone: selectedStyle,
                mode: "rethink", // Rethink mode for variation
            };

            const copyResponse = await generateCopy(copyRequest);
            console.log("Rethought copy for placeholders:", copyResponse);

            // Replace placeholders in canvas if sandbox proxy is available
            if (sandboxProxy) {
                try {
                    const replaceResult = await sandboxProxy.replacePlaceholderText(copyResponse);
                    if (replaceResult.success) {
                        console.log(`Replaced ${replaceResult.replacedCount} placeholder text elements with rethink variation`);
                    } else {
                        console.warn("Placeholder replacement:", replaceResult.error);
                    }
                } catch (replaceError: any) {
                    console.warn("Failed to replace placeholders:", replaceError.message);
                }
            }

            // Also generate full template variation for preview
            const request: GenerateTemplateRequest = {
                rawText: input.trim(),
                platform: selectedPlatform,
                tone: selectedStyle,
                contentType: "general",
                mode: "rethink",
            };

            const response = await generateTemplate(request, "rethink");
            
            setTemplate(response.template);
            setMetadata(response.metadata);
            setPreviewText(formatPreviewText(response.template));
            
            console.log("Rethought template:", response.template);
            console.log("Processing time:", response.metadata.processingTimeMs, "ms");
            if (response.metadata.source) {
                console.log("Source:", response.metadata.source);
            }
            
        } catch (err: any) {
            console.error("Rethink failed:", err);
            setError(err.message || "Failed to rethink content. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setInput(e.target.value);
        // Clear error and preview when user starts typing
        if (error) {
            setError(null);
        }
        if (previewText) {
            setPreviewText("");
            setTemplate(null);
            setMetadata(null);
        }
    };

    const handlePlatformChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedPlatform(e.target.value as Platform);
        // Clear preview when platform changes
        if (previewText) {
            setPreviewText("");
            setTemplate(null);
            setMetadata(null);
        }
    };

    const handleStyleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setSelectedStyle(e.target.value as Style);
        // Clear preview when style changes
        if (previewText) {
            setPreviewText("");
            setTemplate(null);
            setMetadata(null);
        }
    };

    const handleInsertToCanvas = async () => {
        if (!template || !sandboxProxy) {
            setError("Template or sandbox proxy not available");
            return;
        }

        setInserting(true);
        setError(null);

        try {
            const result = await sandboxProxy.insertTemplate(template);
            
            if (result.success) {
                console.log(`Successfully inserted ${result.insertedElements} elements into canvas`);
            } else {
                throw new Error(result.error || "Failed to insert template");
            }
        } catch (err: any) {
            console.error("Insert template failed:", err);
            setError(err.message || "Failed to insert template into canvas. Please try again.");
        } finally {
            setInserting(false);
        }
    };

    return (
        <Theme system="express" scale="medium" color="dark">
            <div className="think-post-container">
                {/* Background pattern overlay */}
                <div className="background-pattern"></div>
                
                {/* Decorative robotic hand on left */}
                <div className="decorative-hand left-hand">
                    <svg viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg">
                        <path d="M30,20 L50,30 L60,50 L55,70 L45,85 L35,80 L25,60 L20,40 Z" fill="url(#handGradient)" opacity="0.6"/>
                        <defs>
                            <linearGradient id="handGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#9B59B6" />
                                <stop offset="100%" stopColor="#3498DB" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                {/* Decorative robotic hand on right */}
                <div className="decorative-hand right-hand">
                    <svg viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg">
                        <path d="M70,20 L50,30 L40,50 L45,70 L55,85 L65,80 L75,60 L80,40 Z" fill="url(#handGradient2)" opacity="0.6"/>
                        <defs>
                            <linearGradient id="handGradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                                <stop offset="0%" stopColor="#E91E63" />
                                <stop offset="100%" stopColor="#9B59B6" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                {/* Header */}
                <div className="header-section">
                    <div className="logo-container">
                        {logoImage ? (
                            <img 
                                src={logoImage} 
                                alt="Think Post Logo" 
                                className="app-logo"
                            />
                        ) : (
                            <div className="logo-fallback">
                                <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
                                    <polygon points="32,10 40,20 50,25 48,35 40,40 32,45 24,40 16,35 14,25 24,20" fill="#FF6B6B" opacity="0.9"/>
                                    <polygon points="28,25 36,30 40,35 38,40 32,42 26,40 24,35 28,30" fill="#4ECDC4" opacity="0.9"/>
                                    <polygon points="30,35 34,38 36,42 32,44 28,42 26,38" fill="#FFE66D" opacity="0.9"/>
                                    <circle cx="45" cy="15" r="2" fill="#95E1D3" opacity="0.8"/>
                                    <circle cx="50" cy="20" r="1.5" fill="#F38181" opacity="0.8"/>
                                </svg>
                            </div>
                        )}
                    </div>
                    <h1 className="app-title">THINK POST</h1>
                </div>

                {/* YOUR CONTENT Section */}
                <div className="content-section">
                    <h2 className="section-title">YOUR CONTENT</h2>
                    <textarea
                        className="content-textarea"
                        placeholder="Paste your draft, idea, or rough thoughts. The AI will refine it for you |"
                        value={input}
                        onChange={handleInputChange}
                        rows={6}
                        disabled={loading}
                    />
                </div>

                {/* PLATFORM SELECTION */}
                <div className="selection-section">
                    <h2 className="section-title">PLATFORM SELECTION</h2>
                    <select
                        className="selection-dropdown"
                        value={selectedPlatform}
                        onChange={handlePlatformChange}
                        disabled={loading}
                    >
                        {PLATFORMS.map((platform) => (
                            <option key={platform.value} value={platform.value}>
                                {platform.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* STYLE SELECTION */}
                <div className="selection-section">
                    <h2 className="section-title">STYLE SELECTION</h2>
                    <select
                        className="selection-dropdown"
                        value={selectedStyle}
                        onChange={handleStyleChange}
                        disabled={loading}
                    >
                        {STYLES.map((style) => (
                            <option key={style.value} value={style.value}>
                                {style.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* AI REFRAMED TEXT PREVIEW */}
                <div className="preview-section">
                    <h2 className="section-title">AI REFRAMED TEXT PREVIEW</h2>
                    <div className="preview-area">
                        {loading ? (
                            <div className="loading-preview">
                                <div className="spinner"></div>
                                <span>Generating...</span>
                            </div>
                        ) : previewText ? (
                            <div className="preview-text">{previewText}</div>
                        ) : (
                            <div className="preview-placeholder">AI-Refined Copy</div>
                        )}
                    </div>
                </div>

                {/* Error Display */}
                {error && (
                    <div className="error-message">
                        <span className="error-icon">⚠️</span>
                        <span>{error}</span>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="button-group">
                    <button
                        className="action-button generate-button"
                        onClick={handleGenerate}
                        disabled={loading || !input.trim()}
                    >
                        GENERATE
                    </button>
                    <button
                        className="action-button rethink-button"
                        onClick={handleRethink}
                        disabled={loading || !input.trim() || !previewText}
                    >
                        RETHINK
                    </button>
                </div>

                {/* Insert to Canvas Button (hidden if no template or sandbox) */}
                {template && sandboxProxy && (
                    <div className="insert-section">
                        <button
                            className="insert-button"
                            onClick={handleInsertToCanvas}
                            disabled={inserting}
                        >
                            {inserting ? "Inserting..." : "Insert into Canvas"}
                        </button>
                    </div>
                )}
            </div>
        </Theme>
    );
};

export default App;
