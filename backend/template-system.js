const PLATFORM_SIZES = {
    general: { width: 1600, height: 900 },
    instagram: { width: 1080, height: 1080 },
    linkedin: { width: 1080, height: 1350 },
    twitter: { width: 1600, height: 900 },
    facebook: { width: 1080, height: 1080 }
};

const STYLE_SYSTEM = {
    professional: {
        background: { type: 'solid', color: '#0F172A' },
        accent: '#6366F1',
        title: { font: 'Inter', weight: 'bold', color: '#FFFFFF' },
        body: { font: 'Inter', weight: 'regular', color: '#CBD5E1' },
        elements: ['accent-bar', 'divider-line'] // Horizontal bar below title + divider between subtitle/body
    },
    business: {
        background: { type: 'solid', color: '#F8FAFC' },
        accent: '#2563EB',
        title: { font: 'Inter', weight: 'semibold', color: '#0F172A' },
        body: { font: 'Inter', weight: 'regular', color: '#475569' },
        elements: ['accent-bar', 'divider-line'] // Same as professional
    },
    friendly: {
        background: { type: 'solid', color: '#FFF7ED' },
        accent: '#FB923C',
        title: { font: 'Poppins', weight: 'bold', color: '#7C2D12' },
        body: { font: 'Poppins', weight: 'regular', color: '#9A3412' },
        elements: ['rounded-card', 'soft-divider']
    },
    casual: {
        background: { type: 'solid', color: '#FDF4FF' },
        accent: '#D946EF',
        title: { font: 'Poppins', weight: 'medium', color: '#701A75' },
        body: { font: 'Poppins', weight: 'regular', color: '#86198F' },
        elements: ['rounded-highlight']
    },
    energetic: {
        background: { type: 'gradient', colors: ['#DC2626', '#F97316'], direction: 'diagonal' },
        accent: '#FEF3C7',
        title: { font: 'Space Grotesk', weight: 'bold', color: '#FFFFFF' },
        body: { font: 'Inter', weight: 'medium', color: '#FFF7ED' },
        elements: ['bold-bar', 'angled-accent']
    },
    exciting: {
        background: { type: 'gradient', colors: ['#7C3AED', '#EC4899'], direction: 'diagonal' },
        accent: '#22D3EE',
        title: { font: 'Space Grotesk', weight: 'bold', color: '#FFFFFF' },
        body: { font: 'Inter', weight: 'regular', color: '#FCE7F3' },
        elements: ['floating-shape']
    },
    calm: {
        background: { type: 'solid', color: '#ECFEFF' },
        accent: '#67E8F9',
        title: { font: 'Lora', weight: 'medium', color: '#164E63' },
        body: { font: 'Lora', weight: 'regular', color: '#155E75' },
        elements: ['rounded-card'] // Rounded rectangle card behind all text content
    },
    peaceful: {
        background: { type: 'solid', color: '#F0FDF4' },
        accent: '#86EFAC',
        title: { font: 'Lora', weight: 'medium', color: '#14532D' },
        body: { font: 'Lora', weight: 'regular', color: '#166534' },
        elements: ['rounded-card'] // Same as calm
    },
    bold: {
        background: { type: 'solid', color: '#020617' },
        accent: '#E11D48',
        title: { font: 'Inter', weight: 'black', color: '#FFFFFF' },
        body: { font: 'Inter', weight: 'medium', color: '#E5E7EB' },
        elements: ['vertical-accent-bar', 'offset-rectangle'] // Vertical bar flush left + optional offset rectangle
    },
    dramatic: {
        background: { type: 'gradient', colors: ['#020617', '#312E81'], direction: 'vertical' },
        accent: '#FACC15',
        title: { font: 'DM Serif Display', weight: 'bold', color: '#FFFFFF' },
        body: { font: 'Lora', weight: 'regular', color: '#E0E7FF' },
        elements: ['vertical-accent-bar', 'offset-rectangle'] // Same as bold
    },
    elegant: {
        background: { type: 'gradient', colors: ['#FAF7F2', '#EDE6DA'], direction: 'vertical' },
        accent: '#C2A14D',
        title: { font: 'Playfair Display', weight: 'regular', color: '#2A2A2A' },
        body: { font: 'Lora', weight: 'regular', color: '#4B4B4B' },
        elements: ['content-frame', 'title-underline'] // Frame around content + underline beneath title
    },
    sophisticated: {
        background: { type: 'solid', color: '#111827' },
        accent: '#A78BFA',
        title: { font: 'Playfair Display', weight: 'regular', color: '#F9FAFB' },
        body: { font: 'Lora', weight: 'regular', color: '#D1D5DB' },
        elements: ['content-frame', 'title-underline'] // Same as elegant
    },
    natural: {
        background: { type: 'solid', color: '#FEFCE8' },
        accent: '#65A30D',
        title: { font: 'Lora', weight: 'regular', color: '#365314' },
        body: { font: 'Lora', weight: 'regular', color: '#4D7C0F' },
        elements: ['organic-separator']
    },
    organic: {
        background: { type: 'solid', color: '#F7FEE7' },
        accent: '#84CC16',
        title: { font: 'Lora', weight: 'regular', color: '#3F6212' },
        body: { font: 'Lora', weight: 'regular', color: '#4D7C0F' },
        elements: ['soft-rounded-block']
    },
    creative: {
        background: { type: 'gradient', colors: ['#0EA5E9', '#6366F1'], direction: 'diagonal' },
        accent: '#FDE68A',
        title: { font: 'Space Grotesk', weight: 'bold', color: '#FFFFFF' },
        body: { font: 'Inter', weight: 'regular', color: '#E0F2FE' },
        elements: ['abstract-circle', 'offset-rectangle'] // Circle behind title + offset rectangle behind content
    },
    artistic: {
        background: { type: 'gradient', colors: ['#18181B', '#7C2D12'], direction: 'diagonal' },
        accent: '#F472B6',
        title: { font: 'DM Serif Display', weight: 'regular', color: '#FFF7ED' },
        body: { font: 'Lora', weight: 'regular', color: '#FED7AA' },
        elements: ['abstract-circle', 'offset-rectangle'] // Same as creative
    },
    minimal: {
        background: { type: 'solid', color: '#F8FAFC' },
        accent: '#CBD5E1',
        title: { font: 'Inter', weight: 'medium', color: '#0F172A' },
        body: { font: 'Inter', weight: 'regular', color: '#475569' },
        elements: ['single-divider'] // Exactly one thin divider line only
    }
};

function generateTemplateJSON(platform, tone, titleContent, bodyContent) {
    const size = PLATFORM_SIZES[platform] || PLATFORM_SIZES.general;
    const style = STYLE_SYSTEM[tone] || STYLE_SYSTEM.minimal;
    
    console.log(`🔧 [template-system] Generating template for tone="${tone}", elements array:`, style.elements);
    const elements = generateDecorativeElements(style.elements, style.accent, size);
    console.log(`🔧 [template-system] Generated ${elements.length} elements:`, elements.map(e => ({ type: e.type, role: e.role, x: e.x, y: e.y, width: e.width, height: e.height })));
    
    const template = {
        canvas: {
            width: size.width,
            height: size.height,
            background: style.background
        },
        elements: elements,
        text: {
            title: {
                content: titleContent || '{{TITLE}}',
                font: style.title.font,
                weight: style.title.weight,
                size: calculateTitleSize(size.height),
                color: style.title.color,
                x: calculateTextX(size.width, style.elements),
                y: calculateTitleY(size.height, style.elements)
            },
            body: {
                content: bodyContent || '{{BODY}}',
                font: style.body.font,
                weight: style.body.weight,
                size: calculateBodySize(size.height),
                color: style.body.color,
                x: calculateTextX(size.width, style.elements),
                y: calculateBodyY(size.height, style.elements, calculateTitleSize(size.height))
            }
        }
    };
    
    return template;
}

function calculateTitleSize(height) {
    if (height <= 900) return 64;
    if (height <= 1080) return 72;
    return 80;
}

function calculateBodySize(height) {
    if (height <= 900) return 24;
    if (height <= 1080) return 28;
    return 32;
}

function calculateTextX(width, elements) {
    if (elements.includes('header-bar') || elements.includes('heavy-bar')) {
        return 120;
    }
    if (width <= 1080) return 80;
    return 120;
}

function calculateTitleY(height, elements) {
    const baseY = height <= 900 ? 160 : 180;
    if (elements.includes('header-bar') || elements.includes('heavy-bar')) {
        return baseY + 60;
    }
    return baseY;
}

function calculateBodyY(height, elements, titleSize) {
    const titleY = calculateTitleY(height, elements);
    return titleY + titleSize + 40;
}

function generateDecorativeElements(elementTypes, accentColor, size) {
    const elements = [];
    const { width, height } = size;
    
    // Calculate content margins (same as text positioning)
    const contentMargin = calculateTextX(width, elementTypes);
    const contentWidth = width - (contentMargin * 2);
    const titleY = calculateTitleY(height, elementTypes);
    const titleSize = calculateTitleSize(height);
    const bodySize = calculateBodySize(height);
    // Calculate body Y position: title Y + title size + gap
    const bodyY = titleY + titleSize + 40; // Gap between title and body
    
    // ENFORCE: Max 3 elements per template
    const maxElements = 3;
    let elementCount = 0;
    
    console.log(`🔧 [generateDecorativeElements] Processing ${elementTypes.length} element types:`, elementTypes);
    elementTypes.forEach(type => {
        if (elementCount >= maxElements) {
            console.log(`⚠️ [generateDecorativeElements] Stopping at max ${maxElements} elements`);
            return; // Stop at max 3 elements
        }
        
        console.log(`🔧 [generateDecorativeElements] Processing element type: "${type}" (${elementCount + 1}/${maxElements})`);
        switch(type) {
            case 'accent-bar': // PROFESSIONAL/BUSINESS: Horizontal bar below title
                // Height: 4-6px, Width: 30-40% of content width, Aligned left with title
                elements.push({
                    type: 'rectangle',
                    role: 'accent',
                    x: contentMargin,
                    y: titleY + titleSize + 20, // Below title with gap (doesn't overlap text)
                    width: Math.round(contentWidth * 0.35), // 35% of content width
                    height: 6, // 4-6px range (using 6px for better visibility)
                    color: accentColor,
                    opacity: 1.0,
                    radius: 0 // Rectangle, not rounded
                });
                elementCount++;
                break;
                
            case 'divider-line': // PROFESSIONAL/BUSINESS: Thin divider between subtitle/body
                // Thin (1-2px), aligned to text margins, between subtitle and body
                // Position: between title and body (midpoint of the gap)
                const dividerY = titleY + titleSize + 32; // Midpoint between title and body
                elements.push({
                    type: 'rectangle', // Line is a thin rectangle
                    role: 'divider',
                    x: contentMargin, // Aligned to text margins
                    y: dividerY, // Between title and body (doesn't overlap)
                    width: contentWidth, // Full content width
                    height: 2, // 1-2px (making it 2px for visibility)
                    color: accentColor,
                    opacity: 0.5 // Increased from 0.3 for better visibility
                });
                elementCount++;
                break;
                
            case 'single-divider': // MINIMAL: Exactly one thin divider only
                elements.push({
                    type: 'rectangle',
                    role: 'divider',
                    x: contentMargin,
                    y: titleY + titleSize + 24, // Below title, doesn't overlap
                    width: contentWidth * 0.6, // 60% width, centered effect
                    height: 1, // Thin (1px)
                    color: accentColor,
                    opacity: 0.2 // Neutral, subtle
                });
                elementCount++;
                break;
                
            case 'content-frame': // ELEGANT/SOPHISTICATED: Frame around content area
                // Stroke-only rectangle with subtle corner radius
                const framePadding = 40;
                elements.push({
                    type: 'rectangle',
                    role: 'frame',
                    x: framePadding, // Aligned to content margins
                    y: framePadding,
                    width: width - (framePadding * 2),
                    height: height - (framePadding * 2),
                    color: accentColor,
                    opacity: 1.0,
                    radius: 8, // Subtle corner radius (6-8px)
                    stroke: 1, // Stroke width 1-2px
                    strokeColor: accentColor,
                    fill: 'transparent' // Stroke only, no fill
                });
                elementCount++;
                break;
                
            case 'title-underline': // ELEGANT/SOPHISTICATED: Thin underline beneath title
                elements.push({
                    type: 'rectangle',
                    role: 'accent',
                    x: contentMargin, // Aligned left with title
                    y: titleY + titleSize + 8, // Directly beneath title (doesn't overlap)
                    width: contentWidth * 0.4, // 40% width, aligned left
                    height: 2, // Thin underline
                    color: accentColor,
                    opacity: 0.6
                });
                elementCount++;
                break;
                
            case 'vertical-accent-bar': // BOLD/ENERGETIC: Vertical bar flush left
                // Width: 12-20px, Height: full canvas height, Position: flush left (exception for Bold)
                elements.push({
                    type: 'rectangle',
                    role: 'accent',
                    x: 0, // Flush left (Bold style exception - can touch edge)
                    y: 0,
                    width: 16, // 12-20px range
                    height: height, // Full canvas height
                    color: accentColor,
                    opacity: 1.0
                });
                elementCount++;
                break;
                
            case 'offset-rectangle': // BOLD/ENERGETIC/CREATIVE/ARTISTIC: Offset rectangle behind title
                // Behind text at low opacity (10-20%), offset position (doesn't overlap text visually)
                elements.push({
                    type: 'rectangle',
                    role: 'accent',
                    x: contentMargin - 30, // Offset left, but aligned to margins concept
                    y: titleY - 20, // Offset up, behind text
                    width: contentWidth + 60,
                    height: titleSize + 60,
                    color: accentColor,
                    opacity: 0.15, // 10-20% opacity
                    radius: 12 // Rounded corners
                });
                elementCount++;
                break;
                
            case 'abstract-circle': // CREATIVE/ARTISTIC: Circular shape behind title
                // Partially cropped, behind text, accent color at 10-20% opacity
                // Note: Express SDK uses rectangle to approximate circle (square with large radius)
                const circleSize = 300;
                elements.push({
                    type: 'rectangle',
                    role: 'accent',
                    x: width - circleSize + 100, // Partially off-canvas (cropped effect)
                    y: titleY - 100, // Behind title
                    width: circleSize,
                    height: circleSize,
                    color: accentColor,
                    opacity: 0.15, // 10-20% opacity
                    radius: circleSize // Square with full radius = circle approximation
                });
                elementCount++;
                break;
                
            case 'rounded-card': // CALM/PEACEFUL: Rounded rectangle card behind all text
                // Corner radius: 24-32px, Opacity: 90-95%, Soft shadow effect
                const cardPadding = 60;
                elements.push({
                    type: 'rectangle',
                    role: 'card',
                    x: contentMargin - cardPadding, // Aligned to content margins concept
                    y: titleY - cardPadding, // Behind text
                    width: contentWidth + (cardPadding * 2),
                    height: height * 0.65, // Covers text area
                    color: '#FFFFFF',
                    opacity: 0.92, // 90-95% opacity
                    radius: 28 // 24-32px range
                });
                elementCount++;
                break;
                
            // Legacy/fallback element types (for backward compatibility)
            case 'thin-divider':
            case 'header-bar':
            case 'heavy-bar':
            case 'bold-bar':
            case 'spotlight-frame':
            case 'abstract-shape':
            case 'soft-divider':
            case 'rounded-highlight':
            case 'angled-accent':
            case 'floating-shape':
            case 'ornate-line':
            case 'framed-section':
            case 'organic-separator':
            case 'soft-rounded-block':
            case 'brush-frame':
            default:
                // Fallback: simple divider if unknown type (only if under max elements)
                if (elementCount < maxElements) {
                    elements.push({
                        type: 'rectangle',
                        role: 'accent',
                        x: contentMargin, // Aligned to margins
                        y: titleY + titleSize + 16, // Below title, doesn't overlap
                        width: contentWidth * 0.5,
                        height: 2,
                        color: accentColor,
                        opacity: 0.4
                    });
                    elementCount++;
                }
        }
    });
    
    // ENFORCE: At least 1 structural element and 1 accent element
    // Structural: card, frame
    // Accent: bars, dividers, circles, rectangles
    const hasStructural = elements.some(e => e.role === 'card' || e.role === 'frame');
    const hasAccent = elements.some(e => e.role === 'accent' || e.role === 'divider');
    
    if (!hasStructural && !hasAccent && elementCount < maxElements) {
        // Add default accent bar if no elements
        elements.push({
            type: 'rectangle',
            role: 'accent',
            x: contentMargin,
            y: titleY + titleSize + 16,
            width: contentWidth * 0.4,
            height: 4,
            color: accentColor,
            opacity: 1.0
        });
        elementCount++;
    }
    
    return elements;
}

module.exports = { generateTemplateJSON, PLATFORM_SIZES, STYLE_SYSTEM };
