// Adobe Express Document API Integration
// Creates editable text elements on the canvas

// Store references to generated elements for cleanup
let generatedElements = [];

/**
 * Clear previously generated elements from the canvas
 */
async function clearPreviousElements() {
    try {
        // Remove all previously created elements
        for (const element of generatedElements) {
            try {
                await element.remove();
            } catch (error) {
                // Element may have been manually deleted, continue
                console.warn('Element already removed:', error);
            }
        }
        generatedElements = [];
    } catch (error) {
        console.error('Error clearing previous elements:', error);
    }
}

/**
 * Apply template data to Adobe Express canvas
 * Creates editable text elements with proper hierarchy
 */
async function applyTemplateToCanvas(templateData) {
    try {
        // Clear previous elements first
        await clearPreviousElements();
        
        // Get current document using Adobe Express API
        const document = await app.document.getDocument();
        const page = document.pages[0];
        
        // Get canvas dimensions
        const canvasWidth = page.width;
        const canvasHeight = page.height;
        
        // Starting position (center of canvas)
        const centerX = canvasWidth / 2;
        let currentY = canvasHeight * 0.25; // Start at 25% from top
        const spacing = 50; // Vertical spacing between elements
        const maxWidth = canvasWidth * 0.8; // Use 80% of canvas width
        
        // Create headline (large, bold)
        const headline = await page.texts.add({
            content: templateData.headline,
            fontSize: 48,
            fontWeight: 700,
            fontFamily: 'Arial',
            fill: { r: 44, g: 62, b: 80 },
            x: centerX,
            y: currentY,
            textAlign: 'center',
            width: maxWidth,
            height: 80
        });
        
        generatedElements.push(headline);
        currentY += 80 + spacing;
        
        // Create subheading (medium)
        const subheading = await page.texts.add({
            content: templateData.subheading,
            fontSize: 24,
            fontWeight: 500,
            fontFamily: 'Arial',
            fill: { r: 74, g: 85, b: 104 },
            x: centerX,
            y: currentY,
            textAlign: 'center',
            width: maxWidth,
            height: 40
        });
        
        generatedElements.push(subheading);
        currentY += 40 + spacing;
        
        // Create body text
        const body = await page.texts.add({
            content: templateData.body,
            fontSize: 16,
            fontWeight: 400,
            fontFamily: 'Arial',
            fill: { r: 44, g: 62, b: 80 },
            x: centerX,
            y: currentY,
            textAlign: 'center',
            width: maxWidth * 0.9,
            height: 120,
            lineHeight: 1.6
        });
        
        generatedElements.push(body);
        currentY += 120 + spacing;
        
        // Create CTA
        const cta = await page.texts.add({
            content: templateData.cta,
            fontSize: 18,
            fontWeight: 600,
            fontFamily: 'Arial',
            fill: { r: 102, g: 126, b: 234 },
            x: centerX,
            y: currentY,
            textAlign: 'center',
            width: maxWidth,
            height: 30
        });
        
        generatedElements.push(cta);
        currentY += 30 + spacing;
        
        // Create hashtags
        const hashtags = await page.texts.add({
            content: templateData.hashtags,
            fontSize: 14,
            fontWeight: 400,
            fontFamily: 'Arial',
            fill: { r: 113, g: 128, b: 150 },
            x: centerX,
            y: currentY,
            textAlign: 'center',
            width: maxWidth,
            height: 30
        });
        
        generatedElements.push(hashtags);
        
        // Center all elements horizontally
        for (const element of generatedElements) {
            try {
                const bounds = await element.getBounds();
                const elementWidth = bounds.width || bounds.right - bounds.left;
                await element.set({
                    x: centerX - (elementWidth / 2)
                });
            } catch (error) {
                // If getBounds fails, element is already positioned
                console.warn('Error centering element:', error);
            }
        }
        
        console.log('Template applied to canvas successfully');
        
    } catch (error) {
        console.error('Error applying template to canvas:', error);
        throw new Error('Failed to apply template to canvas: ' + error.message);
    }
}

// Export function for use in script.js
if (typeof window !== 'undefined') {
    window.applyTemplateToCanvas = applyTemplateToCanvas;
}
