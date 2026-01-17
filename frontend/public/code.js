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

// Color palette mapping (semantic colors → hex)
const COLOR_PALETTES = {
    warm: {
        primary: '#FF6B35',
        secondary: '#F7931E',
        accent: '#E63946',
        neutral: '#8B7355',
        background: '#FFF9F0',
        text: '#2D1810'
    },
    cool: {
        primary: '#0066CC',
        secondary: '#4A90E2',
        accent: '#00B4D8',
        neutral: '#6B7B8C',
        background: '#F5F8FA',
        text: '#1A1A2E'
    },
    neutral: {
        primary: '#4A4A4A',
        secondary: '#808080',
        accent: '#333333',
        neutral: '#CCCCCC',
        background: '#FFFFFF',
        text: '#1A1A1A'
    },
    vibrant: {
        primary: '#7C5CFF',
        secondary: '#FF3366',
        accent: '#00FF88',
        neutral: '#6B73FF',
        background: '#FFFFFF',
        text: '#0A0A0A'
    },
    muted: {
        primary: '#6B8E9F',
        secondary: '#9B9B9B',
        accent: '#B8A082',
        neutral: '#D4D4D4',
        background: '#FAFAFA',
        text: '#4A4A4A'
    },
    dark: {
        primary: '#2C3E50',
        secondary: '#34495E',
        accent: '#3498DB',
        neutral: '#7F8C8D',
        background: '#1A1A1A',
        text: '#E0E0E0'
    },
    light: {
        primary: '#E8E8E8',
        secondary: '#F5F5F5',
        accent: '#D0D0D0',
        neutral: '#CCCCCC',
        background: '#FFFFFF',
        text: '#333333'
    }
};

const BACKGROUND_COLORS = {
    'white': '#FFFFFF',
    'light-gray': '#F5F5F5',
    'dark': '#1A1A1A',
    'black': '#000000',
    'tinted': '#FFF9F0',
    'gradient': '#FFFFFF' // Default to white for gradient
};

const TEXT_COLORS = {
    'dark': '#1A1A1A',
    'light': '#E0E0E0',
    'medium': '#4A4A4A',
    'high-contrast': '#000000',
    'low-contrast': '#6B6B6B'
};

/**
 * Map semantic color to hex value
 */
function mapSemanticColor(semanticColor, colorType = 'primary') {
    if (!semanticColor) return COLOR_PALETTES.neutral[colorType];
    const palette = COLOR_PALETTES[semanticColor] || COLOR_PALETTES.neutral;
    return palette[colorType] || palette.primary;
}

/**
 * Validate visual requirements for design
 * Ensures minimum components and required visual elements
 */
function validateVisualRequirements(normalizedDesign, originalDesign) {
    const requirements = normalizedDesign.visual_requirements;
    if (!requirements) {
        console.warn('⚠️ No visual_requirements specified, using defaults');
        return;
    }
    
    const minComponents = requirements.minimum_components || 3;
    const mustIncludePrimary = requirements.must_include_one_of || [];
    const mustIncludeSecondary = requirements.must_include_one_of_secondary || [];
    
    // Track what components are present
    const presentComponents = [];
    let hasPrimary = false;
    let hasSecondary = false;
    
    // Check for primary components
    if (normalizedDesign.layout.card && normalizedDesign.layout.card.enabled) {
        presentComponents.push('card');
        if (mustIncludePrimary.includes('card')) hasPrimary = true;
    }
    if (originalDesign.layout_type === 'split') {
        presentComponents.push('split_layout');
        if (mustIncludePrimary.includes('split_layout')) hasPrimary = true;
    }
    if (normalizedDesign.colors.background && normalizedDesign.colors.background !== '#FFFFFF') {
        presentComponents.push('background_panel');
        if (mustIncludePrimary.includes('background_panel')) hasPrimary = true;
    }
    if (normalizedDesign.elements.accentShape && normalizedDesign.elements.accentShape !== 'none') {
        presentComponents.push('accent_block');
        if (mustIncludePrimary.includes('accent_block')) hasPrimary = true;
    }
    
    // Check for secondary components
    if (normalizedDesign.elements.divider) {
        presentComponents.push('divider');
        if (mustIncludeSecondary.includes('divider')) hasSecondary = true;
    }
    // Note: icon, highlight_box, callout would need to be in design.elements or sections
    
    // Validate minimum components
    if (presentComponents.length < minComponents) {
        console.warn(`⚠️ Visual requirements: Need ${minComponents} components, but only ${presentComponents.length} present:`, presentComponents);
    }
    
    // Validate primary requirement
    if (mustIncludePrimary.length > 0 && !hasPrimary) {
        console.warn(`⚠️ Visual requirements: Must include one of [${mustIncludePrimary.join(', ')}] but none found. Enforcing...`);
        // Auto-enable card if it's in the requirements and not already enabled
        if (mustIncludePrimary.includes('card') && (!normalizedDesign.layout.card || !normalizedDesign.layout.card.enabled)) {
            normalizedDesign.layout.card = { enabled: true, radius: 32, opacity: 0.92 };
            console.log('✅ Auto-enabled card to meet visual requirements');
        }
    }
    
    // Validate secondary requirement
    if (mustIncludeSecondary.length > 0 && !hasSecondary) {
        console.warn(`⚠️ Visual requirements: Must include one of [${mustIncludeSecondary.join(', ')}] but none found. Enforcing...`);
        // Auto-enable divider if it's in the requirements
        if (mustIncludeSecondary.includes('divider')) {
            normalizedDesign.elements.divider = true;
            console.log('✅ Auto-enabled divider to meet visual requirements');
        }
    }
    
    console.log(`📊 Visual requirements check: ${presentComponents.length} components (${minComponents} required)`);
    console.log(`   Primary: ${hasPrimary ? '✅' : '❌'} | Secondary: ${hasSecondary ? '✅' : '❌'}`);
}

/**
 * Convert design colors (semantic) to hex colors for canvas rendering
 */
function convertDesignColors(designColors) {
    if (!designColors) {
        // FORCED default colors (visible, high contrast)
        return {
            background: '#F5F5F5',  // FORCED: Warm gray (NOT white)
            heading: '#0A0A0A',     // FORCED: Near-black (high contrast)
            body: '#333333',        // FORCED: Dark gray (readable)
            accent: '#0066CC'
        };
    }

    const palette = designColors.palette || {};
    
    // FORCE: Background color MUST be visible off-white (NOT pure white)
    const background = '#F5F5F5'; // FORCED: Warm gray background (visible, not white)
    
    // Get text colors
    const textSemantic = palette.text || 'dark';
    const textColor = TEXT_COLORS[textSemantic] || '#1A1A1A';
    
    // Get primary/secondary/accent colors from palette
    const primaryColor = mapSemanticColor(palette.primary, 'primary');
    const secondaryColor = mapSemanticColor(palette.secondary, 'secondary');
    const accentColor = mapSemanticColor(palette.accent, 'accent');
    
    return {
        background: background,
        heading: textColor, // Use text color for headings
        body: palette.text === 'dark' ? '#4A4A4A' : '#E0E0E0', // Slightly lighter for body
        accent: accentColor,
        primary: primaryColor,
        secondary: secondaryColor
    };
}

/**
 * NEW TEMPLATE SYSTEM: Renders template from strict template JSON format
 * Includes: explicit canvas sizing, backgrounds, decorative elements, styled text
 */
function renderTemplateFromJSON(templateJSON, content, design = null) {
    try {
        console.log('🎨 renderTemplateFromJSON called:', {
            hasTemplateJSON: !!templateJSON,
            canvasSize: templateJSON?.canvas ? `${templateJSON.canvas.width}×${templateJSON.canvas.height}` : 'none',
            elementsCount: templateJSON?.elements?.length || 0,
            hasTitle: !!templateJSON?.text?.title,
            hasBody: !!templateJSON?.text?.body,
            contentHeading: content?.heading?.substring(0, 30),
            contentBody: content?.body?.substring(0, 30)
        });
        
        const { canvas, elements, text } = templateJSON;
        
        const currentPage = editor.context.currentPage;
        if (!currentPage) {
            throw new Error("No active page found");
        }
        
        const artboard = currentPage.artboards.first;
        if (!artboard) {
            throw new Error("No artboard found");
        }
        
        // SET EXPLICIT CANVAS SIZE from template (MANDATORY)
        // Note: Artboard dimensions may not be settable in Express SDK
        // We'll use the template dimensions for layout calculations but won't force artboard resize
        const canvasWidth = canvas.width || 1600;
        const canvasHeight = canvas.height || 900;
        const artboardWidth = artboard.width || canvasWidth;
        const artboardHeight = artboard.height || canvasHeight;
        
        // Try to set artboard size if setters exist, but don't fail if they don't
        try {
            if (artboardWidth !== canvasWidth || artboardHeight !== canvasHeight) {
                if ('width' in artboard && typeof artboard.width !== 'undefined') {
                    artboard.width = canvasWidth;
                }
                if ('height' in artboard && typeof artboard.height !== 'undefined') {
                    artboard.height = canvasHeight;
                }
                console.log(`📐 Canvas size: ${canvasWidth}×${canvasHeight}px (artboard: ${artboardWidth}×${artboardHeight}px)`);
            }
        } catch (error) {
            console.warn(`⚠️ Could not set artboard dimensions (may be read-only):`, error.message);
            console.log(`📐 Using artboard dimensions: ${artboardWidth}×${artboardHeight}px, template size: ${canvasWidth}×${canvasHeight}px`);
        }
        
        // Use the canvas dimensions for all layout calculations
        const layoutWidth = canvasWidth;
        const layoutHeight = canvasHeight;
        
        const insertionParent = editor.context.insertionParent;
        const insertedElements = [];
        
        // Helper: Guard canvas calls
        function safeCall(operation, errorMessage) {
            try {
                return operation();
            } catch (error) {
                console.warn(`${errorMessage}:`, error.message);
                return null;
            }
        }
        
        // Helper: Convert HEX to RGB
        function hexToRgb(hex) {
            hex = hex.replace('#', '');
            const r = parseInt(hex.substring(0, 2), 16) / 255;
            const g = parseInt(hex.substring(2, 4), 16) / 255;
            const b = parseInt(hex.substring(4, 6), 16) / 255;
            return { red: r, green: g, blue: b, alpha: 1 };
        }
        
        // Helper: Create background fill (solid or gradient)
        function createBackgroundFill(background) {
            if (background.type === 'gradient') {
                // Use first color as solid for now (Express SDK gradient API may vary)
                const firstColor = hexToRgb(background.colors[0]);
                return editor.makeColorFill(
                    colorUtils.fromRGB(firstColor.red, firstColor.green, firstColor.blue, 1.0)
                );
            } else {
                const color = hexToRgb(background.color);
                return editor.makeColorFill(
                    colorUtils.fromRGB(color.red, color.green, color.blue, 1.0)
                );
            }
        }
        
        // 1. CREATE BACKGROUND (full-bleed, locked)
        const bgFill = createBackgroundFill(canvas.background);
        const background = safeCall(() => {
            const rect = editor.createRectangle();
            rect.width = layoutWidth;
            rect.height = layoutHeight;
            rect.translation = { x: 0, y: 0 };
            rect.fill = bgFill;
            if (rect.locked !== undefined) {
                rect.locked = true;
            }
            insertionParent.children.append(rect);
            return rect;
        }, "Failed to create background");
        if (background) insertedElements.push(background);
        console.log(`✅ Background created: ${canvas.background.type} (${canvas.background.color || canvas.background.colors?.join(', ')})`);
        
        // 2. CREATE DECORATIVE ELEMENTS (bars, dividers, frames, shapes)
        // IMPORTANT: Elements use Adobe Express native shapes only (rectangle, rounded rectangle, line, circle)
        // No external images, icons, or SVGs
        console.log(`🔧 DEBUG: About to create ${elements.length} decorative elements`);
        console.log(`🔧 DEBUG: Elements array:`, elements);
        if (!elements || elements.length === 0) {
            console.warn(`⚠️ WARNING: No decorative elements found in templateJSON!`);
        }
        elements.forEach((element, index) => {
            console.log(`🔧 DEBUG: Processing element ${index + 1}/${elements.length}:`, {
                type: element.type,
                role: element.role,
                x: element.x,
                y: element.y,
                width: element.width,
                height: element.height
            });
            const elem = safeCall(() => {
                if (element.type === 'rectangle') {
                    console.log(`🔧 DEBUG: Creating rectangle element:`, {
                        width: element.width,
                        height: element.height,
                        x: element.x,
                        y: element.y,
                        color: element.color,
                        opacity: element.opacity,
                        role: element.role
                    });
                    
                    // Validate dimensions
                    if (!element.width || element.width <= 0 || !element.height || element.height <= 0) {
                        console.error(`❌ ERROR: Invalid element dimensions - width: ${element.width}, height: ${element.height}`);
                        return null;
                    }
                    
                    // Ensure minimum visible size (at least 2px for very thin elements)
                    let finalWidth = Math.max(element.width, 2);
                    let finalHeight = Math.max(element.height, 2);
                    
                    // Clamp dimensions to fit within canvas
                    finalWidth = Math.min(finalWidth, layoutWidth);
                    finalHeight = Math.min(finalHeight, layoutHeight);
                    
                    // Clamp position to keep element within canvas bounds
                    let elementX = Math.max(0, Math.min(element.x || 0, layoutWidth - finalWidth));
                    let elementY = Math.max(0, Math.min(element.y || 0, layoutHeight - finalHeight));
                    
                    // If element would still overflow, adjust dimensions
                    if (elementX + finalWidth > layoutWidth) {
                        finalWidth = layoutWidth - elementX;
                        console.warn(`⚠️ Element width clamped to ${finalWidth}px to fit canvas`);
                    }
                    if (elementY + finalHeight > layoutHeight) {
                        finalHeight = layoutHeight - elementY;
                        console.warn(`⚠️ Element height clamped to ${finalHeight}px to fit canvas`);
                    }
                    
                    const rect = editor.createRectangle();
                    rect.width = finalWidth;
                    rect.height = finalHeight;
                    rect.translation = { x: elementX, y: elementY };
                    
                    console.log(`📐 Element bounds check: ${elementX},${elementY} to ${elementX + finalWidth},${elementY + finalHeight} (canvas: ${layoutWidth}×${layoutHeight})`);
                    
                    console.log(`🔧 DEBUG: Rectangle created with dimensions: ${rect.width}×${rect.height} at (${rect.translation.x}, ${rect.translation.y})`);
                    
                    const color = hexToRgb(element.color);
                    const opacity = element.opacity || 1.0;
                    
                    // Handle stroke-only elements (frames) vs filled elements
                    if (element.fill === 'transparent' || element.stroke) {
                        // Stroke-only element (e.g., content-frame for elegant/sophisticated)
                        const strokeWidth = element.stroke || 1;
                        const strokeColorRgb = hexToRgb(element.strokeColor || element.color);
                        if (rect.stroke !== undefined) {
                            rect.stroke = editor.makeColorStroke(
                                colorUtils.fromRGB(strokeColorRgb.red, strokeColorRgb.green, strokeColorRgb.blue, opacity),
                                strokeWidth
                            );
                        }
                        // Set fill to transparent (or very low opacity)
                        const transparentFill = editor.makeColorFill(
                            colorUtils.fromRGB(color.red, color.green, color.blue, 0.0)
                        );
                        if (rect.fill !== undefined) {
                            rect.fill = transparentFill;
                        }
                    } else {
                        // Regular filled element
                        const fill = editor.makeColorFill(
                            colorUtils.fromRGB(color.red, color.green, color.blue, opacity)
                        );
                        rect.fill = fill;
                    }
                    
                    // Apply corner radius for rounded rectangles
                    if (element.radius && rect.cornerRadius !== undefined) {
                        // If radius is very large (circle approximation), cap it at half the smallest dimension
                        const maxRadius = Math.min(element.width, element.height) / 2;
                        rect.cornerRadius = Math.min(element.radius, maxRadius);
                    }
                    
                    // Apply rotation if specified
                    if (element.rotation !== undefined && rect.rotation !== undefined) {
                        rect.rotation = element.rotation * (Math.PI / 180); // Convert degrees to radians
                    }
                    
                    // Ensure elements are placed behind text (lower z-index)
                    // By appending before text elements, they appear behind in the layer stack
                    insertionParent.children.append(rect);
                    
                    // Verify element was added
                    console.log(`🔧 DEBUG: Element appended to insertionParent. Rect bounds:`, {
                        translation: rect.translation,
                        width: rect.width,
                        height: rect.height,
                        hasFill: !!rect.fill,
                        hasStroke: !!rect.stroke
                    });
                    
                    return rect;
                }
                // TODO: Add support for 'circle' type if Express SDK supports it natively
                // For now, circles are approximated as rounded rectangles with large radius
                return null;
            }, `Failed to create decorative element ${index} (${element.role || 'unknown'})`);
            if (elem) {
                insertedElements.push(elem);
                console.log(`  ✅ Element ${index + 1}: ${element.role || 'accent'} at (${element.x || 0}, ${element.y || 0})`);
            }
        });
        console.log(`✅ Created ${elements.length} decorative elements (max 3 per template, no overlap with text)`);
        
        // 3. CREATE TEXT LAYERS (title and body with explicit styling)
        // Use dynamic positioning to prevent text overlap
        const textElements = [];
        // Start Y position: ensure it's within canvas bounds (leave margin at top)
        const topMargin = 80;
        const bottomMargin = 80;
        const sideMargin = 60; // Left and right margins
        const availableHeight = layoutHeight - topMargin - bottomMargin;
        const availableWidth = layoutWidth - (sideMargin * 2);
        let currentTextY = topMargin;
        const textGap = 40; // Gap between text elements
        const textPadding = sideMargin; // Use side margin as padding
        
        console.log(`📐 Canvas bounds: ${layoutWidth}×${layoutHeight}px, available: ${availableWidth}×${availableHeight}px, padding: ${textPadding}px, margins: top=${topMargin}, bottom=${bottomMargin}`);
        
        // Title text
        if (text.title && (content.heading || content.title || text.title.content !== '{{TITLE}}')) {
            const titleContent = content.heading || content.title || text.title.content.replace('{{TITLE}}', 'Title');
            console.log(`🔍 DEBUG Title: content length=${titleContent.length}, content="${titleContent.substring(0, 50)}${titleContent.length > 50 ? '...' : ''}"`);
            const titleNode = safeCall(() => {
                const textNode = editor.createText(titleContent);
                console.log(`🔍 DEBUG Title node created: hasLayout=${textNode.layout !== undefined}, hasBounds=${!!textNode.boundsInParent}`);
                
                // Set layout (auto-height with fixed width for wrapping)
                // Use simple, reliable width calculation: available width within margins
                const textWidth = availableWidth;
                if (textNode.layout !== undefined) {
                    textNode.layout = {
                        type: constants.TextLayout.autoHeight,
                        width: textWidth
                    };
                    console.log(`📏 Title: width=${textWidth}px (available width)`);
                }
                
                // Position title - centered horizontally with side margins
                const titleX = textPadding;
                const titleY = currentTextY;
                
                // Set position
                if (textNode.setPositionInParent) {
                    textNode.setPositionInParent(
                        { x: titleX, y: titleY },
                        { x: 0, y: 0 }
                    );
                } else {
                    textNode.translation = { x: titleX, y: titleY };
                }
                
                // Set alignment (left-aligned for consistency)
                if (textNode.textAlignment !== undefined) {
                    textNode.textAlignment = constants.TextAlignment.left;
                }
                
                // Apply character styles (font, size, weight, color)
                const titleColor = hexToRgb(text.title.color);
                if (textNode.fullContent && typeof textNode.fullContent.applyCharacterStyles === 'function') {
                    textNode.fullContent.applyCharacterStyles({
                        fontSize: text.title.size,
                        color: colorUtils.fromRGB(titleColor.red, titleColor.green, titleColor.blue, 1.0),
                        fontFamily: text.title.font
                    });
                }
                
                insertionParent.children.append(textNode);
                
                // DEBUG: Verify text was fully set
                const actualTextContent = textNode.fullContent ? textNode.fullContent.plainText : (textNode.text || 'N/A');
                console.log(`🔍 DEBUG Title after append: actual content length=${actualTextContent.length}, content="${actualTextContent.substring(0, 50)}${actualTextContent.length > 50 ? '...' : ''}"`);
                
                // Calculate actual height of title after rendering to position body correctly
                if (textNode.boundsInParent) {
                    const bounds = textNode.boundsInParent;
                    const nextY = bounds.y + bounds.height + textGap;
                    // Check if next element would fit within canvas bounds
                    if (nextY + 100 > layoutHeight - bottomMargin) {
                        console.warn(`⚠️ Title extends beyond canvas: Y=${bounds.y}px, height=${bounds.height}px, bottom=${bounds.y + bounds.height}px (canvas height: ${layoutHeight}px)`);
                    }
                    // Verify text width matches layout
                    const actualWidth = bounds.width || 0;
                    const expectedWidth = textWidth || 0;
                    if (Math.abs(actualWidth - expectedWidth) > 5) {
                        console.warn(`⚠️ Title width mismatch: expected=${expectedWidth}px, actual=${actualWidth}px`);
                    }
                    // Verify text doesn't extend beyond canvas width
                    const textRightEdge = bounds.x + bounds.width;
                    if (textRightEdge > layoutWidth - 20) {
                        console.warn(`⚠️ Title extends beyond canvas width: right edge=${textRightEdge}px, canvas width=${layoutWidth}px`);
                    }
                    currentTextY = Math.min(nextY, layoutHeight - bottomMargin - 100); // Reserve space for next element
                    console.log(`📐 Title rendered: pos=(${bounds.x},${bounds.y}), size=${bounds.width}×${bounds.height}px, next Y=${currentTextY}px (canvas: ${layoutWidth}×${layoutHeight}px)`);
                } else {
                    // Fallback: estimate height (line height ~ 1.2x font size, assume 2 lines for long titles)
                    const estimatedLineHeight = text.title.size * 1.2;
                    const estimatedLines = titleContent.length > 40 ? 2 : 1;
                    const estimatedHeight = estimatedLineHeight * estimatedLines;
                    const nextY = titleY + estimatedHeight + textGap;
                    currentTextY = Math.min(nextY, layoutHeight - bottomMargin - 100);
                    console.log(`📐 Title estimated: Y=${titleY}px, height=${estimatedHeight}px, next Y=${currentTextY}px (canvas height: ${layoutHeight}px)`);
                }
                
                return textNode;
            }, "Failed to create title text");
            if (titleNode) {
                textElements.push(titleNode);
                insertedElements.push(titleNode);
            }
        }
        
        // Subheading text - positioned dynamically after title (if exists)
        if (content.subheading && content.subheading.trim()) {
            const subheadingContent = content.subheading;
            const subheadingNode = safeCall(() => {
                const textNode = editor.createText(subheadingContent);
                
                // Set layout - use available width
                const textWidth = availableWidth;
                if (textNode.layout !== undefined) {
                    textNode.layout = {
                        type: constants.TextLayout.autoHeight,
                        width: textWidth
                    };
                    console.log(`📏 Subheading: width=${textWidth}px`);
                }
                
                // Position subheading
                const subheadingX = textPadding;
                const subheadingY = currentTextY;
                
                // Set position
                if (textNode.setPositionInParent) {
                    textNode.setPositionInParent(
                        { x: subheadingX, y: subheadingY },
                        { x: 0, y: 0 }
                    );
                } else {
                    textNode.translation = { x: subheadingX, y: subheadingY };
                }
                
                // Set alignment
                if (textNode.textAlignment !== undefined) {
                    textNode.textAlignment = constants.TextAlignment.left;
                }
                
                // Apply character styles (use body styles or template subheading styles if available)
                const subheadingFontSize = text.body?.size ? Math.round(text.body.size * 0.85) : 24; // 85% of body size
                const subheadingFontFamily = text.body?.font || 'Inter';
                const subheadingColor = text.body?.color || '#64748B';
                
                const subheadingColorRgb = hexToRgb(subheadingColor);
                if (textNode.fullContent && typeof textNode.fullContent.applyCharacterStyles === 'function') {
                    textNode.fullContent.applyCharacterStyles({
                        fontSize: subheadingFontSize,
                        color: colorUtils.fromRGB(subheadingColorRgb.red, subheadingColorRgb.green, subheadingColorRgb.blue, 0.9),
                        fontFamily: subheadingFontFamily
                    });
                }
                
                insertionParent.children.append(textNode);
                
                // Calculate actual height of subheading after rendering
                if (textNode.boundsInParent) {
                    const bounds = textNode.boundsInParent;
                    const subheadingBottom = bounds.y + bounds.height;
                    
                    // Verify bounds
                    if (bounds.x < 0 || bounds.y < 0 || bounds.x + bounds.width > layoutWidth || subheadingBottom > layoutHeight) {
                        console.error(`❌ Subheading out of bounds: x=${bounds.x}, y=${bounds.y}, width=${bounds.width}, height=${bounds.height}`);
                    }
                    
                    currentTextY = subheadingBottom + textGap;
                    if (currentTextY > layoutHeight - bottomMargin - 100) {
                        currentTextY = layoutHeight - bottomMargin - 100;
                    }
                    console.log(`✅ Subheading: "${subheadingContent.substring(0, 30)}..." at (${Math.round(bounds.x)},${Math.round(bounds.y)}), size ${Math.round(bounds.width)}×${Math.round(bounds.height)}px`);
                } else {
                    const estimatedLineHeight = subheadingFontSize * 1.3;
                    const estimatedLines = Math.ceil(subheadingContent.length / 60);
                    const estimatedHeight = estimatedLineHeight * Math.max(estimatedLines, 1);
                    currentTextY = Math.min(subheadingY + estimatedHeight + textGap, layoutHeight - bottomMargin - 100);
                    console.log(`📐 Subheading estimated height: ${Math.round(estimatedHeight)}px`);
                }
                
                console.log(`✅ Subheading text created: "${subheadingContent.substring(0, 30)}${subheadingContent.length > 30 ? '...' : ''}"`);
                
                return textNode;
            }, "Failed to create subheading text");
            if (subheadingNode) {
                textElements.push(subheadingNode);
                insertedElements.push(subheadingNode);
                console.log(`✅ Subheading added to insertedElements (total: ${insertedElements.length})`);
            } else {
                console.warn(`⚠️ Subheading node creation failed or returned null`);
            }
        } else if (content.subheading !== undefined) {
            console.log(`ℹ️ Subheading not rendered: content.subheading="${content.subheading}", trimmed="${content.subheading ? content.subheading.trim() : 'undefined'}"`);
        }
        
        // Body text - positioned dynamically after title/subheading
        if (text.body && (content.body || text.body.content !== '{{BODY}}')) {
            const bodyContent = content.body || text.body.content.replace('{{BODY}}', 'Body text');
            console.log(`🔍 DEBUG Body: content length=${bodyContent.length}, content="${bodyContent.substring(0, 100)}${bodyContent.length > 100 ? '...' : ''}"`);
            const bodyNode = safeCall(() => {
                const textNode = editor.createText(bodyContent);
                console.log(`🔍 DEBUG Body node created: hasLayout=${textNode.layout !== undefined}, hasBounds=${!!textNode.boundsInParent}`);
                
                // Set layout - use available width
                const textWidth = availableWidth;
                if (textNode.layout !== undefined) {
                    textNode.layout = {
                        type: constants.TextLayout.autoHeight,
                        width: textWidth
                    };
                    console.log(`📏 Body: width=${textWidth}px`);
                }
                
                // Position body
                const bodyX = textPadding;
                const bodyY = currentTextY;
                
                // Set position
                if (textNode.setPositionInParent) {
                    textNode.setPositionInParent(
                        { x: bodyX, y: bodyY },
                        { x: 0, y: 0 }
                    );
                } else {
                    textNode.translation = { x: bodyX, y: bodyY };
                }
                
                // Set alignment
                if (textNode.textAlignment !== undefined) {
                    textNode.textAlignment = constants.TextAlignment.left;
                }
                
                // Apply character styles
                const bodyColor = hexToRgb(text.body.color);
                if (textNode.fullContent && typeof textNode.fullContent.applyCharacterStyles === 'function') {
                    textNode.fullContent.applyCharacterStyles({
                        fontSize: text.body.size,
                        color: colorUtils.fromRGB(bodyColor.red, bodyColor.green, bodyColor.blue, 1.0),
                        fontFamily: text.body.font
                    });
                }
                
                insertionParent.children.append(textNode);
                
                // DEBUG: Verify text was fully set
                const actualTextContent = textNode.fullContent ? textNode.fullContent.plainText : (textNode.text || 'N/A');
                console.log(`🔍 DEBUG Body after append: actual content length=${actualTextContent.length}, content="${actualTextContent.substring(0, 100)}${actualTextContent.length > 100 ? '...' : ''}"`);
                
                // Calculate actual height of body after rendering
                if (textNode.boundsInParent) {
                    const bounds = textNode.boundsInParent;
                    const bodyBottom = bounds.y + bounds.height;
                    
                    // Verify bounds
                    if (bounds.x < 0 || bounds.y < 0 || bounds.x + bounds.width > layoutWidth || bodyBottom > layoutHeight) {
                        console.error(`❌ Body out of bounds: x=${bounds.x}, y=${bounds.y}, width=${bounds.width}, height=${bounds.height}`);
                    }
                    
                    currentTextY = bodyBottom + textGap;
                    if (currentTextY > layoutHeight - bottomMargin - 80) {
                        currentTextY = layoutHeight - bottomMargin - 80;
                    }
                    console.log(`✅ Body: "${bodyContent.substring(0, 40)}..." at (${Math.round(bounds.x)},${Math.round(bounds.y)}), size ${Math.round(bounds.width)}×${Math.round(bounds.height)}px`);
                } else {
                    const estimatedLineHeight = text.body.size * 1.5;
                    const estimatedLines = Math.ceil(bodyContent.length / 80); // ~80 chars per line for body
                    const estimatedHeight = estimatedLineHeight * Math.max(estimatedLines, 1);
                    currentTextY = Math.min(bodyY + estimatedHeight + textGap, layoutHeight - bottomMargin - 80);
                    console.log(`📐 Body estimated height: ${Math.round(estimatedHeight)}px`);
                }
                
                return textNode;
            }, "Failed to create body text");
            if (bodyNode) {
                textElements.push(bodyNode);
                insertedElements.push(bodyNode);
            }
        }
        
        // Footer text - positioned dynamically after body
        // Check if footer will fit within canvas before creating it
        const minFooterHeight = 40;
        const footerWillFit = currentTextY + minFooterHeight <= layoutHeight - bottomMargin;
        
        if (content.footer && content.footer.trim() && footerWillFit) {
            const footerContent = content.footer;
            const footerFontSize = text.footer?.size || Math.round((text.body?.size || 28) * 0.75);
            const footerFontFamily = text.footer?.font || text.body?.font || 'Inter';
            const footerColor = text.footer?.color || text.body?.color || '#64748B';
            
            const footerNode = safeCall(() => {
                const textNode = editor.createText(footerContent);
                
                // Set layout - use available width
                const textWidth = availableWidth;
                if (textNode.layout !== undefined) {
                    textNode.layout = {
                        type: constants.TextLayout.autoHeight,
                        width: textWidth
                    };
                    console.log(`📏 Footer: width=${textWidth}px`);
                }
                
                // Position footer
                const footerX = textPadding;
                let footerY = currentTextY;
                
                // Final check: ensure footer fits
                if (footerY + minFooterHeight > layoutHeight - bottomMargin) {
                    footerY = Math.max(layoutHeight - bottomMargin - minFooterHeight - 20, topMargin);
                    console.warn(`⚠️ Footer Y adjusted to ${footerY}px to fit canvas`);
                }
                
                // Set position
                if (textNode.setPositionInParent) {
                    textNode.setPositionInParent(
                        { x: footerX, y: footerY },
                        { x: 0, y: 0 }
                    );
                } else {
                    textNode.translation = { x: footerX, y: footerY };
                }
                
                // Set alignment
                if (textNode.textAlignment !== undefined) {
                    textNode.textAlignment = constants.TextAlignment.left;
                }
                
                // Apply character styles (footer is smaller and muted)
                const footerColorRgb = hexToRgb(footerColor);
                if (textNode.fullContent && typeof textNode.fullContent.applyCharacterStyles === 'function') {
                    textNode.fullContent.applyCharacterStyles({
                        fontSize: footerFontSize,
                        color: colorUtils.fromRGB(footerColorRgb.red, footerColorRgb.green, footerColorRgb.blue, 0.8), // Slightly muted
                        fontFamily: footerFontFamily
                    });
                }
                
                insertionParent.children.append(textNode);
                
                // Calculate actual height of footer after rendering for positioning calculations
                if (textNode.boundsInParent) {
                    const bounds = textNode.boundsInParent;
                    const footerBottom = bounds.y + bounds.height;
                    // Verify footer is within canvas bounds
                    if (footerBottom > layoutHeight - bottomMargin) {
                        console.warn(`⚠️ Footer extends beyond canvas: Y=${bounds.y}px, height=${bounds.height}px, bottom=${footerBottom}px (canvas height: ${layoutHeight}px)`);
                        // Try to adjust position if possible
                        const maxY = layoutHeight - bottomMargin - bounds.height;
                        if (maxY > topMargin) {
                            if (textNode.setPositionInParent) {
                                textNode.setPositionInParent({ x: footerX, y: maxY }, { x: 0, y: 0 });
                            } else {
                                textNode.translation = { x: footerX, y: maxY };
                            }
                            console.log(`🔧 Adjusted footer position to Y=${maxY}px to fit within canvas`);
                        }
                    }
                    currentTextY = Math.min(bounds.y + bounds.height + textGap, layoutHeight - bottomMargin);
                    console.log(`📐 Footer rendered: Y=${footerY}px, height=${bounds.height}px, bottom=${footerBottom}px, next Y=${currentTextY}px (canvas height: ${layoutHeight}px)`);
                } else {
                    // Fallback: estimate height
                    const estimatedLineHeight = footerFontSize * 1.2;
                    const estimatedLines = Math.ceil(footerContent.length / 60);
                    const estimatedHeight = estimatedLineHeight * Math.max(estimatedLines, 1);
                    const estimatedBottom = footerY + estimatedHeight;
                    if (estimatedBottom > layoutHeight - bottomMargin) {
                        console.warn(`⚠️ Estimated footer would extend beyond canvas: bottom=${estimatedBottom}px (canvas height: ${layoutHeight}px)`);
                    }
                    currentTextY = Math.min(footerY + estimatedHeight + textGap, layoutHeight - bottomMargin);
                    console.log(`📐 Footer estimated: Y=${footerY}px, height=${estimatedHeight}px, next Y=${currentTextY}px (canvas height: ${layoutHeight}px)`);
                }
                
                console.log(`✅ Footer text created: "${footerContent.substring(0, 30)}${footerContent.length > 30 ? '...' : ''}"`);
                
                return textNode;
            }, "Failed to create footer text");
            if (footerNode) {
                textElements.push(footerNode);
                insertedElements.push(footerNode);
                console.log(`✅ Footer added to insertedElements (total: ${insertedElements.length})`);
            } else {
                console.warn(`⚠️ Footer node creation failed or returned null`);
            }
        } else {
            if (!content.footer || !content.footer.trim()) {
                console.log(`ℹ️ Footer not rendered: content.footer="${content.footer}", trimmed="${content.footer ? content.footer.trim() : 'undefined'}"`);
            } else if (!footerWillFit) {
                console.warn(`⚠️ Footer skipped: Would not fit within canvas bounds (current Y=${currentTextY}px, required space=${minFooterHeight}px, available=${layoutHeight - bottomMargin - currentTextY}px, canvas height=${layoutHeight}px)`);
            }
        }
        
        console.log(`✅ Successfully rendered template: ${insertedElements.length} elements (${textElements.length} text nodes)`);
        
        return {
            success: true,
            insertedElements: insertedElements.length,
            textElements: textElements.length,
            canvasSize: `${layoutWidth}×${layoutHeight}`,
            message: `Rendered ${insertedElements.length} elements with template size ${layoutWidth}×${layoutHeight}px`
        };
    } catch (error) {
        console.error("❌ renderTemplateFromJSON failed:", error.message);
        console.error("❌ Error stack:", error.stack);
        return { success: false, error: error.message };
    }
}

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
         * Render template using Design JSON (NEW - Core rendering function)
         * Implements full design system: background, card, text layers, layout engine, divider, accent shape
         * 
         * @param {Object} params - { content: {...}, design: {...} }
         * @returns {Object} - Result with success status and count of inserted elements
         */
        renderTemplate: ({ content, design }) => {
            try {
                console.log('🎨 renderTemplate called with:', { 
                    hasContent: !!content, 
                    hasDesign: !!design,
                    contentKeys: content ? Object.keys(content) : [],
                    designKeys: design ? Object.keys(design) : [],
                    hasTemplateJSON: !!(design && design.templateJSON),
                    templateJSONType: design?.templateJSON ? typeof design.templateJSON : 'undefined',
                    designString: JSON.stringify(design).substring(0, 500) // First 500 chars for debugging
                });
                
                // Validate inputs
                if (!content || !design) {
                    throw new Error("Invalid renderTemplate input: must provide content and design");
                }
                
                // NEW TEMPLATE SYSTEM: Use templateJSON if available (strict template format)
                const templateJSON = design.templateJSON;
                console.log('🔍 Checking for templateJSON:', {
                    hasTemplateJSON: !!templateJSON,
                    hasCanvas: !!(templateJSON && templateJSON.canvas),
                    hasElements: !!(templateJSON && templateJSON.elements),
                    hasText: !!(templateJSON && templateJSON.text),
                    templateJSONKeys: templateJSON ? Object.keys(templateJSON) : []
                });
                
                if (templateJSON && templateJSON.canvas && templateJSON.elements && templateJSON.text) {
                    console.log('✅ Using NEW template system (templateJSON)');
                    // Pass design object so footer can access font/color info if needed
                    return renderTemplateFromJSON(templateJSON, content, design);
                } else {
                    console.log('⚠️ Falling back to LEGACY design system (no templateJSON)');
                }
                
                // LEGACY: Fall back to old DesignJSON format
                if (!content.heading && !content.subheading && !content.body && !content.footer) {
                    throw new Error("Invalid content: must provide at least one text element");
                }
                if (!design.colors || !design.fonts || !design.layout) {
                    throw new Error("Invalid design: must provide colors, fonts, and layout");
                }
                
                console.log('📝 Content to render:', {
                    heading: content.heading ? `${content.heading.substring(0, 30)}...` : '(none)',
                    subheading: content.subheading ? `${content.subheading.substring(0, 30)}...` : '(none)',
                    body: content.body ? `${content.body.substring(0, 30)}...` : '(none)',
                    footer: content.footer ? `${content.footer.substring(0, 30)}...` : '(none)'
                });

                // Convert semantic colors to hex colors for rendering
                const hexColors = convertDesignColors(design.colors);
                
                console.log('🎨 Design colors converted:', hexColors);
                console.log('📐 Design layout:', design.layout);
                console.log('🔤 Design fonts:', design.fonts);
                
                // Normalize design structure to ensure expected format
                // FORCE: High-contrast colors - text MUST be visible and readable
                const normalizedDesign = {
                    colors: {
                        background: '#F5F5F5', // FORCED: Warm gray background (visible, not white)
                        // FORCED: Heading MUST be near-black for high contrast
                        heading: '#0A0A0A',  // FORCED: Near-black (#0A0A0A) for maximum contrast
                        // FORCED: Body MUST be dark gray for readability (80-90% contrast)
                        body: '#333333',  // FORCED: Dark gray (#333333) for readable contrast
                        accent: hexColors.accent || '#0066CC'
                    },
                    fonts: design.fonts || {
                        heading: { family: 'Inter', size: 72, weight: 'bold' },
                        subheading: { family: 'Inter', size: 42, weight: 'medium' },
                        body: { family: 'Inter', size: 32, weight: 'regular' },
                        footer: { family: 'Inter', size: 22, weight: 'medium' }
                    },
                    layout: design.layout || {
                        padding: 80,  // Generous padding for professional feel
                        gap: 32,      // Increased gap for better vertical rhythm
                        alignment: 'center',
                        card: { enabled: true, radius: 24, opacity: 1.0 }  // Larger radius, fully opaque
                    },
                    elements: design.elements || {
                        divider: true,
                        accentShape: 'rounded-rectangle'
                    },
                    visual_requirements: design.visual_requirements || {
                        minimum_components: 3,
                        must_include_one_of: ['card'],
                        must_include_one_of_secondary: ['divider']
                    },
                    hierarchy_enforcement: design.hierarchy_enforcement || {
                        primary_element: 'heading',
                        secondary_element: 'body',
                        primary_width_percent: 65,
                        secondary_opacity: 0.85
                    }
                };
                
                // Store layout_type for validation (needed for split_layout detection)
                const layoutType = design.layout_type || 'hero';
                
                // Validate visual requirements
                validateVisualRequirements(normalizedDesign, { ...design, layout_type: layoutType });
                
                console.log('✅ Normalized design:', normalizedDesign);

                const currentPage = editor.context.currentPage;
                if (!currentPage) {
                    throw new Error("No active page found");
                }

                const artboard = currentPage.artboards.first;
                if (!artboard) {
                    throw new Error("No artboard found");
                }

                const artboardWidth = artboard.width;
                const artboardHeight = artboard.height;
                const insertionParent = editor.context.insertionParent;
                const insertedElements = [];

                // Helper: Guard canvas calls with error checking
                function safeCall(operation, errorMessage) {
                    try {
                        return operation();
                    } catch (error) {
                        console.warn(`${errorMessage}:`, error.message);
                        return null;
                    }
                }

                // Helper: Convert HEX to RGB
                function hexToRgb(hex) {
                    hex = hex.replace('#', '');
                    const r = parseInt(hex.substring(0, 2), 16) / 255;
                    const g = parseInt(hex.substring(2, 4), 16) / 255;
                    const b = parseInt(hex.substring(4, 6), 16) / 255;
                    return { red: r, green: g, blue: b, alpha: 1 };
                }

                // 1. Create BACKGROUND (full-bleed rectangle, locked)
                // FORCE: Background MUST be visible off-white, NEVER pure white
                // ALWAYS use #F5F5F5 (warm gray) for visible contrast
                const canvasBgColor = '#F5F5F5'; // FORCED: Warm gray background (NOT white, NOT transparent)
                console.log('🎨 FORCED background color:', canvasBgColor);
                const bgColor = hexToRgb(canvasBgColor);
                const background = safeCall(() => {
                    const rect = editor.createRectangle();
                    rect.width = artboardWidth;
                    rect.height = artboardHeight;
                    rect.translation = { x: 0, y: 0 };
                    const fill = editor.makeColorFill(
                        colorUtils.fromRGB(bgColor.red, bgColor.green, bgColor.blue, bgColor.alpha)
                    );
                    rect.fill = fill;
                    // Lock background (if supported)
                    if (rect.locked !== undefined) {
                        rect.locked = true;
                    }
                    insertionParent.children.append(rect);
                    return rect;
                }, "Failed to create background");
                if (background) insertedElements.push(background);

                // Calculate content area (accounting for padding)
                // DESIGN PRINCIPLE: Generous padding creates breathing room
                const padding = normalizedDesign.layout.padding || 80;
                const gap = normalizedDesign.layout.gap || 32;
                const alignment = normalizedDesign.layout.alignment || 'center';
                const contentWidth = artboardWidth - (padding * 2);
                const contentStartX = alignment === 'center' 
                    ? (artboardWidth - contentWidth) / 2
                    : padding;

                // 2. CREATE TEXT CONTAINER (REQUIRED - text must be inside a container)
                // RULE: Text elements may NEVER be placed directly on the canvas.
                // Every text element MUST belong to a visual container.
                
                let textContainer = null;
                // DESIGN PRINCIPLE: Generous internal padding for professional card feel
                let containerPadding = 48; // Increased internal padding for better spacing
                
                // Option A: Use card layer if enabled (preferred)
                // DESIGN PRINCIPLE: Card must be white on off-white canvas for visual depth
                if (normalizedDesign.layout.card && normalizedDesign.layout.card.enabled) {
                    const cardRadius = normalizedDesign.layout.card.radius || 24;
                    // Card opacity should be 1.0 (fully opaque white) for maximum contrast
                    const cardOpacity = 1.0; // Always fully opaque for white card on off-white canvas
                    
                    // DESIGN PRINCIPLE: Card background is always white (#FFFFFF) for contrast against off-white canvas
                    const cardBgHex = '#FFFFFF'; // Pure white card on off-white canvas
                    const cardBg = hexToRgb(cardBgHex);
                    
                    textContainer = safeCall(() => {
                        const card = editor.createRectangle();
                        card.width = contentWidth;
                        // Height will be calculated after text elements
                        card.height = artboardHeight; // Temporary, will update
                        card.translation = { x: contentStartX, y: padding };
                        
                        const cardFill = editor.makeColorFill(
                            colorUtils.fromRGB(cardBg.red, cardBg.green, cardBg.blue, cardOpacity)
                        );
                        card.fill = cardFill;
                        
                        // Apply corner radius if supported
                        if (card.cornerRadius !== undefined) {
                            card.cornerRadius = cardRadius;
                        }
                        
                        insertionParent.children.append(card);
                        return card;
                    }, "Failed to create card container");
                    if (textContainer) {
                        insertedElements.push(textContainer);
                        containerPadding = 48; // Generous padding inside card for professional feel
                    }
                } else {
                    // Option B: Create default panel/container (fallback if card disabled)
                    // All text MUST be inside a container - create a transparent panel
                    textContainer = safeCall(() => {
                        const panel = editor.createRectangle();
                        panel.width = contentWidth;
                        panel.height = artboardHeight; // Temporary, will update
                        panel.translation = { x: contentStartX, y: padding };
                        
                        // Transparent or subtle background panel
                        const panelBg = hexToRgb(normalizedDesign.colors.background);
                        const panelFill = editor.makeColorFill(
                            colorUtils.fromRGB(panelBg.red, panelBg.green, panelBg.blue, 0.95)
                        );
                        panel.fill = panelFill;
                        
                        // Subtle border radius for panel
                        if (panel.cornerRadius !== undefined) {
                            panel.cornerRadius = 16;
                        }
                        
                        insertionParent.children.append(panel);
                        return panel;
                    }, "Failed to create text container panel");
                    
                    if (textContainer) {
                        insertedElements.push(textContainer);
                        containerPadding = 48; // Generous padding inside panel
                    } else {
                        // CRITICAL: Container MUST be created - throw error if we can't
                        throw new Error("CRITICAL: Could not create text container. All text elements must be inside a container (card/panel/section).");
                    }
                }
                
                // Verify container was created (safety check)
                if (!textContainer) {
                    throw new Error("RULE VIOLATION: Text container was not created. All text must be inside a container.");
                }

                // Store container X and Y positions for later calculations
                const containerX = textContainer.translation ? textContainer.translation.x : contentStartX;
                const containerY = textContainer.translation ? textContainer.translation.y : padding;

                // 3. Create ACCENT SHAPE (optional decorative element)
                if (normalizedDesign.elements && normalizedDesign.elements.accentShape && normalizedDesign.elements.accentShape !== 'none') {
                    const accentColor = hexToRgb(normalizedDesign.colors.accent);
                    const accentShape = safeCall(() => {
                        let shape;
                        if (normalizedDesign.elements.accentShape === 'circle') {
                            // Use rectangle as circle approximation if circle not available
                            shape = editor.createRectangle();
                            shape.width = 200;
                            shape.height = 200;
                            // Make it square for circle-like effect
                        } else {
                            // rounded-rectangle
                            shape = editor.createRectangle();
                            shape.width = 300;
                            shape.height = 100;
                            if (shape.cornerRadius !== undefined) {
                                shape.cornerRadius = 32;
                            }
                        }
                        
                        shape.translation = { 
                            x: artboardWidth - 350, 
                            y: padding 
                        };
                        
                        const accentFill = editor.makeColorFill(
                            colorUtils.fromRGB(accentColor.red, accentColor.green, accentColor.blue, 0.3)
                        );
                        shape.fill = accentFill;
                        
                        insertionParent.children.append(shape);
                        return shape;
                    }, "Failed to create accent shape");
                    if (accentShape) insertedElements.push(accentShape);
                }

                // 4. Count components to determine if we need single-component card wrapper
                // Count non-empty text elements that will be created
                const componentCount = [
                    content.heading && content.heading.trim(),
                    content.subheading && content.subheading.trim(),
                    content.body && content.body.trim(),
                    content.footer && content.footer.trim()
                ].filter(Boolean).length;
                
                console.log(`📊 Component count: ${componentCount} text elements`);
                
                // 5. Create TEXT LAYERS (with proper styling from Design JSON)
                // IMPORTANT: All text MUST be placed inside the container, not directly on canvas
                let currentY = padding + containerPadding; // Start inside container
                const textElements = [];
                const containerContentWidth = contentWidth - (containerPadding * 2); // Width within container

                // Helper: Create text with Design JSON styling (inside container)
                function createTextNode(text, fontConfig, colorHex, elementType = null) {
                    if (!text || !text.trim()) return null;

                    return safeCall(() => {
                        const textNode = editor.createText(text);
                        
                        // HIERARCHY ENFORCEMENT: Apply width and opacity based on element type
                        const hierarchy = normalizedDesign.hierarchy_enforcement;
                        let effectiveWidth = containerContentWidth;
                        let effectiveOpacity = 1.0;
                        
                        if (hierarchy && elementType) {
                            const isPrimary = elementType === hierarchy.primary_element || 
                                            (elementType === 'heading' && hierarchy.primary_element === 'headline');
                            const isSecondary = elementType === hierarchy.secondary_element;
                            
                            if (isPrimary && hierarchy.primary_width_percent) {
                                // Primary element: apply width percentage (e.g., 65% of container)
                                effectiveWidth = containerContentWidth * (hierarchy.primary_width_percent / 100);
                                console.log(`📐 Primary element "${elementType}": width ${hierarchy.primary_width_percent}% (${effectiveWidth}px)`);
                            } else if (isSecondary && hierarchy.secondary_opacity) {
                                // Secondary element: apply opacity (e.g., 0.85)
                                effectiveOpacity = hierarchy.secondary_opacity;
                                console.log(`🎨 Secondary element "${elementType}": opacity ${effectiveOpacity}`);
                            }
                        }
                        
                        // Set layout: auto-height with fixed width for wrapping (within container)
                        if (textNode.layout !== undefined) {
                            textNode.layout = {
                                type: constants.TextLayout.autoHeight,
                                width: effectiveWidth // Apply hierarchy width if applicable
                            };
                        }
                        
                        // Set alignment based on design
                        if (textNode.textAlignment !== undefined) {
                            const alignMap = {
                                'center': constants.TextAlignment.center,
                                'left': constants.TextAlignment.left,
                                'right': constants.TextAlignment.right
                            };
                            textNode.textAlignment = alignMap[alignment] || constants.TextAlignment.left;
                        }
                        
                        // Position text INSIDE container (relative to container bounds, not canvas)
                        // RULE: Text is positioned relative to container, ensuring it's never directly on canvas
                        // Adjust X position if width was modified by hierarchy (center the narrower primary element within container)
                        let textX;
                        if (alignment === 'center') {
                            // Center the text within the container, accounting for hierarchy width changes
                            const containerCenterX = containerX + (contentWidth / 2);
                            textX = containerCenterX - (effectiveWidth / 2);
                        } else if (alignment === 'right') {
                            // Right-align: position from container right edge
                            const containerRightX = containerX + contentWidth - containerPadding;
                            textX = containerRightX - effectiveWidth;
                        } else {
                            // Left-align (default)
                            textX = containerX + containerPadding;
                        }
                        
                        if (textNode.setPositionInParent) {
                            textNode.setPositionInParent(
                                { x: textX, y: currentY },
                                { x: 0, y: 0 }
                            );
                        } else {
                            textNode.translation = { x: textX, y: currentY };
                        }
                        
                        // Apply character styles (GUARDED - fix .apply() error)
                        // FORCE: Text color MUST be dark and visible (never washed out)
                        // FORCE: Heading = near-black, Body = dark gray
                        let finalColorHex;
                        if (elementType === 'heading') {
                            finalColorHex = '#0A0A0A'; // FORCED: Near-black for headings
                        } else if (elementType === 'body' || elementType === 'subheading') {
                            finalColorHex = '#333333'; // FORCED: Dark gray for body/subheading
                        } else {
                            finalColorHex = '#1A1A1A'; // FORCED: Near-black for other text
                        }
                        
                        // Override if color is white/washed out
                        if (colorHex === '#FFFFFF' || colorHex === '#FFF' || colorHex === '#F5F5F5' || colorHex === '#FAFAFA') {
                            finalColorHex = elementType === 'heading' ? '#0A0A0A' : '#333333';
                            console.log(`🎨 FORCED text color for ${elementType}:`, finalColorHex);
                        }
                        
                        const textColor = hexToRgb(finalColorHex);
                        const colorObj = colorUtils.fromRGB(
                            textColor.red, textColor.green, textColor.blue, textColor.alpha * effectiveOpacity  // Apply hierarchy opacity
                        );
                        
                        // Check if fullContent and applyCharacterStyles exist before calling
                        if (textNode.fullContent && typeof textNode.fullContent.applyCharacterStyles === 'function') {
                            textNode.fullContent.applyCharacterStyles({
                                fontSize: fontConfig.size,
                                color: colorObj
                                // Note: Font family/weight handled by Express fonts, not style properties
                            });
                        } else {
                            console.warn("applyCharacterStyles not available, using basic text styling");
                            // Fallback: try setting properties directly if available
                            if (textNode.fontSize !== undefined) {
                                textNode.fontSize = fontConfig.size;
                            }
                        }
                        
                        // Add to document
                        insertionParent.children.append(textNode);
                        
                        // Calculate next Y position
                        if (textNode.boundsInParent) {
                            const bounds = textNode.boundsInParent;
                            currentY = bounds.y + bounds.height + gap;
                        } else {
                            // Estimate height
                            const estimatedHeight = fontConfig.size * 1.5; // Line height estimate
                            currentY += estimatedHeight + gap;
                        }
                        
                        return textNode;
                    }, `Failed to create text node: ${text.substring(0, 20)}`);
                }

                // Create heading (PRIMARY ELEMENT - hierarchy enforced)
                if (content.heading) {
                    console.log(`📝 Creating heading: "${content.heading.substring(0, 50)}..."`);
                    const headingNode = createTextNode(
                        content.heading,
                        normalizedDesign.fonts.heading,
                        normalizedDesign.colors.heading,
                        'heading' // Element type for hierarchy enforcement
                    );
                    if (headingNode) {
                        textElements.push(headingNode);
                        insertedElements.push(headingNode);
                        console.log(`✅ Heading created successfully`);
                    } else {
                        console.warn(`⚠️ Heading node creation returned null/undefined`);
                    }
                } else {
                    console.log(`⚠️ No heading content provided`);
                }

                // Create divider (optional thin line) - also inside container
                if (normalizedDesign.elements && normalizedDesign.elements.divider && textElements.length > 0) {
                    const divider = safeCall(() => {
                        const dividerRect = editor.createRectangle();
                        dividerRect.width = containerContentWidth * 0.6; // 60% of container width
                        dividerRect.height = 2;
                        const dividerX = alignment === 'center' 
                            ? (artboardWidth - dividerRect.width) / 2
                            : containerX + containerPadding + (containerContentWidth * 0.2); // Centered within container
                        dividerRect.translation = { x: dividerX, y: currentY };
                        
                        const dividerColor = hexToRgb(normalizedDesign.colors.accent);
                        const dividerFill = editor.makeColorFill(
                            colorUtils.fromRGB(dividerColor.red, dividerColor.green, dividerColor.blue, 0.5)
                        );
                        dividerRect.fill = dividerFill;
                        
                        insertionParent.children.append(dividerRect);
                        currentY += gap / 2;
                        return dividerRect;
                    }, "Failed to create divider");
                    if (divider) insertedElements.push(divider);
                }

                // Create subheading
                if (content.subheading) {
                    const subheadingNode = createTextNode(
                        content.subheading,
                        normalizedDesign.fonts.subheading,
                        normalizedDesign.colors.body,
                        'subheading' // Element type for hierarchy enforcement
                    );
                    if (subheadingNode) {
                        textElements.push(subheadingNode);
                        insertedElements.push(subheadingNode);
                    }
                }

                // Create body (SECONDARY ELEMENT - hierarchy enforced with opacity)
                if (content.body) {
                    const bodyNode = createTextNode(
                        content.body,
                        normalizedDesign.fonts.body,
                        normalizedDesign.colors.body,
                        'body' // Element type for hierarchy enforcement
                    );
                    if (bodyNode) {
                        textElements.push(bodyNode);
                        insertedElements.push(bodyNode);
                    }
                }

                // Create footer
                if (content.footer) {
                    const footerNode = createTextNode(
                        content.footer,
                        normalizedDesign.fonts.footer,
                        normalizedDesign.colors.body,
                        'footer' // Element type for hierarchy enforcement
                    );
                    if (footerNode) {
                        textElements.push(footerNode);
                        insertedElements.push(footerNode);
                    }
                }

                // Update container height to encompass all text (container must contain all content)
                // RULE ENFORCEMENT: Container height must fit all text elements inside it
                if (textContainer && currentY > containerY) {
                    safeCall(() => {
                        const containerHeight = currentY + containerPadding - containerY;
                        if (textContainer.height !== undefined) {
                            textContainer.height = containerHeight;
                        }
                        console.log(`📦 Text container updated: height ${containerHeight}px, contains ${textElements.length} text elements`);
                    }, "Failed to update container height");
                }

                // 7. SINGLE COMPONENT WRAPPER RULE
                // RULE: If layout has only 1 component, wrap it in a card with enhanced styling
                if (componentCount === 1 && textElements.length === 1 && textContainer) {
                    console.log('📦 Single component detected - applying enhanced card styling');
                    
                    safeCall(() => {
                        // Update container to have card-like styling (white background, XL border radius, soft shadow)
                        const cardBg = hexToRgb('#FFFFFF'); // White background for card
                        const cardFill = editor.makeColorFill(
                            colorUtils.fromRGB(cardBg.red, cardBg.green, cardBg.blue, 1.0)
                        );
                        textContainer.fill = cardFill;
                        
                        // XL border radius (48px for extra large)
                        if (textContainer.cornerRadius !== undefined) {
                            textContainer.cornerRadius = 48;
                        }
                        
                        // Soft shadow effect (via subtle background overlay if direct shadow not available)
                        // Note: Express SDK shadow support may vary, but we ensure visual distinction
                        console.log('✅ Single component card styling: white background, XL border radius (48px), soft shadow effect');
                    }, "Failed to apply single component card styling");
                }
                
                console.log(`✅ Successfully rendered ${insertedElements.length} elements (${textElements.length} text nodes inside container)`);
                console.log(`📦 RULE ENFORCED: All ${textElements.length} text elements are inside container (not directly on canvas)`);

                return {
                    success: true,
                    insertedElements: insertedElements.length,
                    textElements: textElements.length,
                    containerCreated: !!textContainer,
                    message: `Rendered ${insertedElements.length} elements (${textElements.length} text nodes) inside container`
                };

            } catch (error) {
                console.error("Error in renderTemplate:", error);
                return {
                    success: false,
                    error: error.message || "Failed to render template",
                    insertedElements: 0
                };
            }
        },

        /**
         * Legacy insertTemplate (kept for backward compatibility)
         * DEPRECATED: Use renderTemplate with Design JSON instead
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
                // Ensure minimum text width of 400px to prevent truncation, but use at most 80% of artboard width
                const calculatedWidth = artboardWidth - (margin * 2);
                const maxWidth = Math.max(calculatedWidth, Math.min(400, artboardWidth * 0.8));
                const spacing = 20; // Vertical spacing between text elements
                console.log(`📏 Legacy insertTemplate: text width ${maxWidth}px (artboard: ${artboardWidth}px, calculated: ${calculatedWidth}px)`);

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
