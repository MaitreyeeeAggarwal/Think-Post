import addOnSandboxSdk from "add-on-sdk-document-sandbox";
import { editor, colorUtils, constants } from "express-document-sdk";

// Get the document sandbox runtime.
const { runtime } = addOnSandboxSdk.instance;

/**
 * Template structure expected from UI:
 * {
 *   content: { heading, subheading, body, footer },
 *   typography: { fontFamily, fontWeight, spacing },  // Note: fontWeight in template is informational only
 *   layout: { layoutId },
 *   color: { paletteId }
 * }
 * 
 * NOTE: In the Express Document SDK, font weight is determined by the font's PostScript name
 * (e.g., "SourceSans3-Bold" vs "SourceSans3-Regular"), not a separate fontWeight style property.
 * For now, we use default fonts which create fully editable text nodes.
 */

// Helper function to convert hex color to RGB
function hexToRgb(hex) {
    // Remove # if present
    hex = hex.replace('#', '');
    
    // Parse RGB values
    const r = parseInt(hex.substring(0, 2), 16) / 255;
    const g = parseInt(hex.substring(2, 4), 16) / 255;
    const b = parseInt(hex.substring(4, 6), 16) / 255;
    
    return { red: r, green: g, blue: b, alpha: 1 };
}

// Color palettes mapping (simplified - you can expand this)
const COLOR_PALETTES = {
    'professional-blue': { primary: '#1a73e8', secondary: '#5f6368', muted: '#80868b' },
    'default': { primary: '#000000', secondary: '#5f6368', muted: '#80868b' }
};

function start() {
    // APIs to be exposed to the UI runtime
    // i.e., to the `index.html` file of this add-on.
    const sandboxApi = {
        createRectangle: () => {
            const rectangle = editor.createRectangle();

            // Define rectangle dimensions.
            rectangle.width = 240;
            rectangle.height = 180;

            // Define rectangle position.
            rectangle.translation = { x: 10, y: 10 };

            // Define rectangle color.
            const color = { red: 0.32, green: 0.34, blue: 0.89, alpha: 1 };

            // Fill the rectangle with the color.
            const rectangleFill = editor.makeColorFill(color);
            rectangle.fill = rectangleFill;

            // Add the rectangle to the document.
            const insertionParent = editor.context.insertionParent;
            insertionParent.children.append(rectangle);
        },

        /**
         * Inserts a social media template into the canvas.
         * Creates separate, editable text nodes for heading, subheading, body, and footer.
         * 
         * @param {Object} template - The template object from the UI
         * @returns {Object} - Result with success status and count of inserted elements
         */
        insertTemplate: (template) => {
            try {
                // Validate template structure
                if (!template || !template.content) {
                    throw new Error("Invalid template: missing content");
                }

                // Get the current page and artboard for layout calculations
                const currentPage = editor.context.currentPage;
                const artboard = currentPage.artboards.first;
                const artboardWidth = artboard.width;
                const artboardHeight = artboard.height;

                // Calculate layout values
                const margin = 40; // Margin from edges
                const maxWidth = artboardWidth - (margin * 2); // Text area width
                const spacing = 20; // Vertical spacing between text elements

                // Get color palette
                const paletteId = template.color?.paletteId || 'default';
                const palette = COLOR_PALETTES[paletteId] || COLOR_PALETTES['default'];
                const primaryColor = hexToRgb(palette.primary);
                const secondaryColor = hexToRgb(palette.secondary);
                const mutedColor = hexToRgb(palette.muted);

                // Starting Y position (centered vertically if possible)
                let currentY = margin;
                const totalContentHeight = 400; // Estimated total height
                if (artboardHeight > totalContentHeight + (margin * 2)) {
                    currentY = (artboardHeight - totalContentHeight) / 2;
                }

                const insertedElements = [];
                const insertionParent = editor.context.insertionParent;

                // 1. Create HEADING text node (large, bold)
                if (template.content.heading && template.content.heading.trim()) {
                    const headingText = editor.createText(template.content.heading);
                    
                    // Set layout: auto-height with fixed width for wrapping
                    headingText.layout = {
                        type: constants.TextLayout.autoHeight,
                        width: maxWidth
                    };

                    // Set text alignment
                    headingText.textAlignment = constants.TextAlignment.left;

                    // Position the heading
                    headingText.setPositionInParent(
                        { x: margin, y: currentY },
                        { x: 0, y: 0 }
                    );

                    // Apply character styles: large, primary color
                    // Note: Font weight is determined by the font itself, not a separate style property
                    const headingColor = colorUtils.fromRGB(primaryColor.red, primaryColor.green, primaryColor.blue, primaryColor.alpha);
                    headingText.fullContent.applyCharacterStyles({
                        fontSize: 32, // Large heading
                        color: headingColor
                    });

                    // Add to document
                    insertionParent.children.append(headingText);
                    insertedElements.push(headingText);

                    // Update Y position for next element
                    const headingBounds = headingText.boundsInParent;
                    currentY = headingBounds.y + headingBounds.height + spacing;
                }

                // 2. Create SUBHEADING text node (medium size)
                if (template.content.subheading && template.content.subheading.trim()) {
                    const subheadingText = editor.createText(template.content.subheading);
                    
                    // Set layout: auto-height with fixed width
                    subheadingText.layout = {
                        type: constants.TextLayout.autoHeight,
                        width: maxWidth
                    };

                    subheadingText.textAlignment = constants.TextAlignment.left;

                    // Position the subheading
                    subheadingText.setPositionInParent(
                        { x: margin, y: currentY },
                        { x: 0, y: 0 }
                    );

                    // Apply character styles: medium size, secondary color
                    const subheadingColor = colorUtils.fromRGB(secondaryColor.red, secondaryColor.green, secondaryColor.blue, secondaryColor.alpha);
                    subheadingText.fullContent.applyCharacterStyles({
                        fontSize: 20,
                        color: subheadingColor
                    });

                    // Add to document
                    insertionParent.children.append(subheadingText);
                    insertedElements.push(subheadingText);

                    // Update Y position
                    const subheadingBounds = subheadingText.boundsInParent;
                    currentY = subheadingBounds.y + subheadingBounds.height + spacing;
                }

                // 3. Create BODY text node (normal size, most space)
                if (template.content.body && template.content.body.trim()) {
                    const bodyText = editor.createText(template.content.body);
                    
                    // Set layout: auto-height with fixed width for wrapping
                    bodyText.layout = {
                        type: constants.TextLayout.autoHeight,
                        width: maxWidth
                    };

                    bodyText.textAlignment = constants.TextAlignment.left;

                    // Position the body text
                    bodyText.setPositionInParent(
                        { x: margin, y: currentY },
                        { x: 0, y: 0 }
                    );

                    // Apply character styles: normal size, primary color
                    const bodyColor = colorUtils.fromRGB(primaryColor.red, primaryColor.green, primaryColor.blue, primaryColor.alpha);
                    bodyText.fullContent.applyCharacterStyles({
                        fontSize: 16, // Normal body text
                        color: bodyColor
                    });

                    // Add to document
                    insertionParent.children.append(bodyText);
                    insertedElements.push(bodyText);

                    // Update Y position
                    const bodyBounds = bodyText.boundsInParent;
                    currentY = bodyBounds.y + bodyBounds.height + spacing;
                }

                // 4. Create FOOTER text node (small, muted)
                if (template.content.footer && template.content.footer.trim()) {
                    const footerText = editor.createText(template.content.footer);
                    
                    // Set layout: auto-height with fixed width
                    footerText.layout = {
                        type: constants.TextLayout.autoHeight,
                        width: maxWidth
                    };

                    footerText.textAlignment = constants.TextAlignment.left;

                    // Position the footer
                    footerText.setPositionInParent(
                        { x: margin, y: currentY },
                        { x: 0, y: 0 }
                    );

                    // Apply character styles: small, muted color
                    const footerColor = colorUtils.fromRGB(mutedColor.red, mutedColor.green, mutedColor.blue, mutedColor.alpha);
                    footerText.fullContent.applyCharacterStyles({
                        fontSize: 12, // Small footer
                        color: footerColor
                    });

                    // Add to document
                    insertionParent.children.append(footerText);
                    insertedElements.push(footerText);
                }

                console.log(`Successfully inserted ${insertedElements.length} text elements`);

                return {
                    success: true,
                    insertedElements: insertedElements.length,
                    message: `Inserted ${insertedElements.length} text elements into canvas`
                };

            } catch (error) {
                console.error("Error inserting template:", error);
                return {
                    success: false,
                    error: error.message || "Failed to insert template",
                    insertedElements: 0
                };
            }
        },

        /**
         * Replaces placeholder text elements in the document with AI-generated content.
         * Finds text nodes containing "Sample Heading", "Sample Subheading", or "Sample Footer"
         * and replaces their text content.
         * 
         * @param {Object} copy - Object with heading, subheading, footer properties
         * @returns {Object} - Result with success status and count of replaced elements
         */
        replacePlaceholderText: (copy) => {
            try {
                if (!copy || (!copy.heading && !copy.subheading && !copy.footer)) {
                    throw new Error("Invalid copy: must provide at least one of heading, subheading, or footer");
                }

                const replacedElements = [];
                const placeholders = {
                    "Sample Heading": copy.heading || null,
                    "Sample Subheading": copy.subheading || null,
                    "Sample Footer": copy.footer || null
                };

                // Get the current page and artboard
                const currentPage = editor.context.currentPage;
                const artboard = currentPage.artboards.first;

                // Recursive function to find and replace text in all text nodes
                function findAndReplaceText(node) {
                    if (!node) return;

                    // Check if this is a text node
                    if (node.type === "Text" || node.type === "text") {
                        try {
                            const currentText = node.fullContent ? node.fullContent.text : node.text || "";
                            
                            // Check for placeholder text (case-insensitive match)
                            const normalizedCurrentText = currentText.trim();
                            for (const [placeholder, replacement] of Object.entries(placeholders)) {
                                if (replacement && normalizedCurrentText.toLowerCase() === placeholder.toLowerCase()) {
                                    // Replace the text
                                    if (node.fullContent) {
                                        node.fullContent.text = replacement;
                                    } else if (node.text !== undefined) {
                                        node.text = replacement;
                                    }
                                    replacedElements.push({ placeholder, replacement });
                                    console.log(`Replaced "${placeholder}" with "${replacement}"`);
                                    break; // Only replace once per node
                                }
                            }
                        } catch (textError) {
                            console.warn("Error accessing text node:", textError.message);
                        }
                    }

                    // Recursively check children
                    if (node.allChildren) {
                        for (const child of node.allChildren) {
                            findAndReplaceText(child);
                        }
                    } else if (node.children) {
                        for (const child of node.children) {
                            findAndReplaceText(child);
                        }
                    }
                }

                // Start search from artboard
                findAndReplaceText(artboard);

                console.log(`Successfully replaced ${replacedElements.length} placeholder text elements`);

                return {
                    success: true,
                    replacedCount: replacedElements.length,
                    replacedElements: replacedElements,
                    message: `Replaced ${replacedElements.length} placeholder text elements`
                };

            } catch (error) {
                console.error("Error replacing placeholder text:", error);
                return {
                    success: false,
                    error: error.message || "Failed to replace placeholder text",
                    replacedCount: 0
                };
            }
        }
    };

    // Expose `sandboxApi` to the UI runtime.
    runtime.exposeApi(sandboxApi);
}

start();
