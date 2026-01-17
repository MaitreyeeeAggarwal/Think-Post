import React, { useState } from "react";
import { Button } from "@swc-react/button";
import { Theme } from "@swc-react/theme";
import { AddOnSDKAPI } from "https://new.express.adobe.com/static/add-on-sdk/sdk.js";
import { generateTemplate, GenerateTemplateRequest, generateCopy, GenerateCopyRequest, generateDesign, GenerateDesignRequest } from "../services/api.service";
import { GeneratedTemplate, TemplateMetadata, DesignJSON } from "../types/app.types";
import logoImage from "../assets/images/logo.svg";
import "./App.css";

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
    const [design, setDesign] = useState<DesignJSON | null>(null); // Stage 2: Design JSON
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
            // Stage 1: Generate Content (Content AI)
            const contentRequest: GenerateTemplateRequest = {
                rawText: input.trim(),
                platform: selectedPlatform,
                tone: selectedStyle,
                contentType: "general",
                mode: "generate",
            };

            const contentResponse = await generateTemplate(contentRequest, "generate");
            
            // Stage 2: Generate Design (Design AI)
            // Pass content to design endpoint so template system can use it
            const designRequest: GenerateDesignRequest = {
                platform: selectedPlatform,
                tone: selectedStyle,
                mode: "generate",
                title: contentResponse.template.content.heading,
                body: contentResponse.template.content.body || contentResponse.template.content.subheading
            };

            const designJSON = await generateDesign(designRequest);
            
            // Store both content and design
            setTemplate(contentResponse.template);
            setDesign(designJSON);
            setMetadata(contentResponse.metadata);
            setPreviewText(formatPreviewText(contentResponse.template));
            
            console.log("✅ Generated content:", contentResponse.template.content);
            console.log("✅ Generated design:", designJSON);
            console.log("Processing time:", contentResponse.metadata.processingTimeMs, "ms");
            
        } catch (err: any) {
            console.error("Generate template failed:", err);
            setError(err.message || "Failed to generate content. Please try again.");
            setTemplate(null);
            setDesign(null);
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
            // Keep existing content, regenerate ONLY Design JSON (Stage 2)
            if (!template) {
                throw new Error("No existing content to rethink. Please generate first.");
            }

            // Stage 2 ONLY: Regenerate Design JSON with new variation
            // Pass existing content to design endpoint so template system can use it
            const designRequest: GenerateDesignRequest = {
                platform: selectedPlatform,
                tone: selectedStyle,
                mode: "rethink", // Rethink mode for design variation
                title: template.content.heading,
                body: template.content.body || template.content.subheading
            };

            const newDesign = await generateDesign(designRequest);
            
            // Keep content, update only design
            setDesign(newDesign);
            
            console.log("✅ Rethought design (content unchanged):", newDesign);
            console.log("💡 Click 'Insert into Canvas' to see the new design applied");
            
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
        if (!template || !design || !sandboxProxy) {
            setError("Template, design, or sandbox proxy not available");
            return;
        }

        setInserting(true);
        setError(null);

        try {
            // Use renderTemplate with both content and design
            const result = await sandboxProxy.renderTemplate({
                content: template.content,
                design: design
            });
            
            if (result.success) {
                console.log(`✅ Successfully rendered ${result.insertedElements} elements into canvas`);
            } else {
                throw new Error(result.error || "Failed to render template");
            }
        } catch (err: any) {
            console.error("Render template failed:", err);
            setError(err.message || "Failed to render template into canvas. Please try again.");
        } finally {
            setInserting(false);
        }
    };

    return (
        <Theme system="express" scale="medium" color="dark">
            <div className="think-post-container">
                {/* Background pattern overlay */}
                {/* ASSET USAGE: All decorative UI backgrounds come from /ui-assets/background (or imported from assets/images) */}
                <div className="background-pattern"></div>

                {/* Header - Branded Logo + Text Wordmark */}
                {/* 
                    ASSET USAGE RULES:
                    - All logos come from /ui-assets/brand (or imported from assets/images)
                    - All decorative UI backgrounds come from /ui-assets/background
                    - No emojis
                    - No placeholder icons
                */}
                <div className="header-section">
                    <div className="branded-header">
                        <img 
                            src={logoImage} 
                            alt="Think Post Logo" 
                            className="brand-logo"
                        />
                        <h1 className="brand-wordmark-text">ThinkPost</h1>
                    </div>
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
                        <span className="error-icon"></span>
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
                </div>

                {/* Insert to Canvas Button (hidden if no template, design, or sandbox) */}
                {template && design && sandboxProxy && (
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
