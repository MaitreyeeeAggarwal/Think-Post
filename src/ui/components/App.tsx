import React, { useState } from "react";
import { Button } from "@swc-react/button";
import { Theme } from "@swc-react/theme";
import { AddOnSDKAPI } from "https://new.express.adobe.com/static/add-on-sdk/sdk.js";
import { generateTemplate, GenerateTemplateRequest } from "../services/api.service";
import { GeneratedTemplate, TemplateMetadata } from "../types/app.types";
import "./App.css";

interface AppProps {
    addOnUISdk: AddOnSDKAPI;
    sandboxProxy: any;
}

const App: React.FC<AppProps> = ({ addOnUISdk, sandboxProxy }) => {
    const [input, setInput] = useState<string>("");
    const [loading, setLoading] = useState<boolean>(false);
    const [inserting, setInserting] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [template, setTemplate] = useState<GeneratedTemplate | null>(null);
    const [metadata, setMetadata] = useState<TemplateMetadata | null>(null);

    const handleGenerate = async () => {
        if (!input.trim()) {
            setError("Please enter some text");
            return;
        }

        setLoading(true);
        setError(null);
        setTemplate(null);
        setMetadata(null);

        try {
            const request: GenerateTemplateRequest = {
                rawText: input.trim(),
                // Optional: Add platform, tone, contentType selection UI later
                platform: "general",
                tone: "professional",
                contentType: "general",
            };

            const response = await generateTemplate(request);
            
            setTemplate(response.template);
            setMetadata(response.metadata);
            
            console.log("Generated template:", response.template);
            console.log("Processing time:", response.metadata.processingTimeMs, "ms");
            
        } catch (err: any) {
            console.error("Generate template failed:", err);
            setError(err.message || "Failed to generate template. Please try again.");
            setTemplate(null);
            setMetadata(null);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setInput(e.target.value);
        // Clear error and template when user starts typing
        if (error) {
            setError(null);
        }
        if (template) {
            setTemplate(null);
            setMetadata(null);
        }
    };

    const handleClear = () => {
        setInput("");
        setError(null);
        setTemplate(null);
        setMetadata(null);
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
                // Optionally show success message
                // You could add a success state here if needed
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
        <Theme system="express" scale="medium" color="light">
            <div className="app-container">
                <h2 className="app-title">Think Post</h2>
                
                <div className="input-section">
                    <label htmlFor="post-input" className="input-label">
                        Enter your content or prompt
                    </label>
                    <textarea
                        id="post-input"
                        className="textarea"
                        placeholder="Type your content here..."
                        value={input}
                        onChange={handleInputChange}
                        rows={6}
                        disabled={loading}
                    />
                </div>

                <div className="button-section">
                    <Button
                        variant="cta"
                        size="m"
                        onClick={handleGenerate}
                        disabled={loading || !input.trim()}
                    >
                        {loading ? "Generating..." : "Generate Template"}
                    </Button>
                    {template && (
                        <div className="clear-button-wrapper">
                            <Button
                                variant="secondary"
                                size="m"
                                onClick={handleClear}
                            >
                                Clear & Start Over
                            </Button>
                        </div>
                    )}
                </div>

                {loading && (
                    <div className="loading-state">
                        <div className="spinner" />
                        <span>Processing your request with AI...</span>
                    </div>
                )}

                {error && (
                    <div className="error-state">
                        <span className="error-icon">⚠️</span>
                        <span className="error-message">{error}</span>
                    </div>
                )}

                {template && !loading && (
                    <div className="template-display">
                        <h3 className="template-section-title">Generated Template</h3>
                        
                        {/* Content Structure */}
                        <div className="template-section">
                            <h4 className="template-subtitle">Content Structure</h4>
                            <div className="template-content">
                                {template.content.heading && (
                                    <div className="template-field">
                                        <span className="field-label">Heading:</span>
                                        <span className="field-value">{template.content.heading}</span>
                                    </div>
                                )}
                                {template.content.subheading && (
                                    <div className="template-field">
                                        <span className="field-label">Subheading:</span>
                                        <span className="field-value">{template.content.subheading}</span>
                                    </div>
                                )}
                                {template.content.body && (
                                    <div className="template-field">
                                        <span className="field-label">Body:</span>
                                        <span className="field-value body-text">
                                            {template.content.body.split("\n").map((line, i) => (
                                                <React.Fragment key={i}>
                                                    {line}
                                                    {i < template.content.body.split("\n").length - 1 && <br />}
                                                </React.Fragment>
                                            ))}
                                        </span>
                                    </div>
                                )}
                                {template.content.footer && (
                                    <div className="template-field">
                                        <span className="field-label">Footer:</span>
                                        <span className="field-value">{template.content.footer}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Design Specifications */}
                        <div className="template-section">
                            <h4 className="template-subtitle">Design Specifications</h4>
                            <div className="template-specs">
                                <div className="spec-item">
                                    <span className="spec-label">Typography:</span>
                                    <span className="spec-value">
                                        {template.typography.fontFamily} ({template.typography.fontWeight}, {template.typography.spacing})
                                    </span>
                                </div>
                                <div className="spec-item">
                                    <span className="spec-label">Layout:</span>
                                    <span className="spec-value">{template.layout.layoutId}</span>
                                </div>
                                <div className="spec-item">
                                    <span className="spec-label">Color Palette:</span>
                                    <span className="spec-value">{template.color.paletteId}</span>
                                </div>
                            </div>
                        </div>

                        {/* Metadata */}
                        {metadata && (
                            <div className="template-metadata">
                                <span className="metadata-text">
                                    Processed in {metadata.processingTimeMs}ms
                                </span>
                            </div>
                        )}

                        <div className="template-actions">
                            <Button
                                variant="cta"
                                size="m"
                                onClick={handleInsertToCanvas}
                                disabled={inserting || !sandboxProxy}
                            >
                                {inserting ? "Inserting..." : "Insert into Canvas"}
                            </Button>
                            {!sandboxProxy && (
                                <div className="template-warning">
                                    <span className="warning-icon">⚠️</span>
                                    <span className="warning-text">
                                        Canvas insertion requires document sandbox. Please ensure you're in an active document.
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </Theme>
    );
};

export default App;
