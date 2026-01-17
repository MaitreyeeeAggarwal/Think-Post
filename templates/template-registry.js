const TEMPLATE_REGISTRY = {
    professional: {
        fonts: { title: { family: 'Inter', weight: 700 }, body: { family: 'Inter', weight: 400 } },
        background: { type: 'solid', color: '#F1F5F9' },
        colors: { title: '#0F172A', body: '#475569', accent: '#2563EB' },
        decorative: { cards: true, dividers: true, shadows: true },
        layout: { alignment: 'left', grid: true }
    },
    business: {
        fonts: { title: { family: 'Inter', weight: 700 }, body: { family: 'Inter', weight: 400 } },
        background: { type: 'solid', color: '#FFFFFF' },
        colors: { title: '#0F172A', body: '#475569', accent: '#2563EB' },
        decorative: { cards: true, dividers: true, shadows: true },
        layout: { alignment: 'left', grid: true }
    },
    friendly: {
        fonts: { title: { family: 'Poppins', weight: 600 }, body: { family: 'Inter', weight: 400 } },
        background: { type: 'gradient', colors: ['#EEF2FF', '#FAE8FF'], direction: 'to-bottom-right' },
        colors: { title: '#1E1B4B', body: '#312E81', accent: '#EC4899' },
        decorative: { roundedCards: true, blobs: true },
        layout: { alignment: 'center', spacing: 'spacious' }
    },
    casual: {
        fonts: { title: { family: 'Poppins', weight: 600 }, body: { family: 'Inter', weight: 400 } },
        background: { type: 'gradient', colors: ['#EEF2FF', '#FAE8FF'], direction: 'to-bottom' },
        colors: { title: '#1E1B4B', body: '#312E81', accent: '#EC4899' },
        decorative: { roundedCards: true, blobs: true },
        layout: { alignment: 'center', spacing: 'spacious' }
    },
    energetic: {
        fonts: { title: { family: 'Space Grotesk', weight: 700 }, body: { family: 'Inter', weight: 500 } },
        background: { type: 'gradient', colors: ['#4F46E5', '#9333EA'], direction: 'diagonal' },
        colors: { title: '#FFFFFF', body: '#FDE68A', accent: '#F97316' },
        decorative: { colorBlocks: true, diagonalDividers: true, motionShapes: true },
        layout: { alignment: 'center', spacing: 'tight' }
    },
    exciting: {
        fonts: { title: { family: 'Space Grotesk', weight: 700 }, body: { family: 'Inter', weight: 500 } },
        background: { type: 'gradient', colors: ['#9333EA', '#EC4899'], direction: 'diagonal' },
        colors: { title: '#FFFFFF', body: '#FDE68A', accent: '#F97316' },
        decorative: { colorBlocks: true, diagonalDividers: true, motionShapes: true },
        layout: { alignment: 'center', spacing: 'tight' }
    },
    calm: {
        fonts: { title: { family: 'DM Sans', weight: 600 }, body: { family: 'DM Sans', weight: 400 } },
        background: { type: 'gradient', colors: ['#ECFEFF', '#F0FDFA'], direction: 'to-bottom' },
        colors: { title: '#134E4A', body: '#065F46', accent: '#2DD4BF' },
        decorative: { thinLines: true, roundedContainers: true },
        layout: { alignment: 'center', spacing: 'large', contrast: 'low' }
    },
    peaceful: {
        fonts: { title: { family: 'DM Sans', weight: 600 }, body: { family: 'DM Sans', weight: 400 } },
        background: { type: 'gradient', colors: ['#F0FDFA', '#ECFEFF'], direction: 'to-bottom-left' },
        colors: { title: '#134E4A', body: '#065F46', accent: '#2DD4BF' },
        decorative: { thinLines: true, roundedContainers: true },
        layout: { alignment: 'center', spacing: 'large', contrast: 'low' }
    },
    bold: {
        fonts: { title: { family: 'Oswald', weight: 700 }, body: { family: 'Inter', weight: 500 } },
        background: { type: 'solid', color: '#020617' },
        colors: { title: '#FFFFFF', body: '#CBD5E1', accent: '#EF4444' },
        decorative: { heavyDividers: true, accentBars: true },
        layout: { alignment: 'center', spacing: 'medium' }
    },
    dramatic: {
        fonts: { title: { family: 'Oswald', weight: 700 }, body: { family: 'Inter', weight: 500 } },
        background: { type: 'solid', color: '#000000' },
        colors: { title: '#FFFFFF', body: '#CBD5E1', accent: '#EF4444' },
        decorative: { heavyDividers: true, accentBars: true },
        layout: { alignment: 'center', spacing: 'medium' }
    },
    elegant: {
        fonts: { title: { family: 'Playfair Display', weight: 700 }, body: { family: 'Lora', weight: 400 } },
        background: { type: 'gradient', colors: ['#FAF9F6', '#F5F3EF'], direction: 'to-bottom' },
        colors: { title: '#1C1917', body: '#44403C', accent: '#A16207' },
        decorative: { serifDividers: true, ornateFrames: true },
        layout: { alignment: 'left', spacing: 'editorial' }
    },
    sophisticated: {
        fonts: { title: { family: 'Playfair Display', weight: 700 }, body: { family: 'Lora', weight: 400 } },
        background: { type: 'gradient', colors: ['#F5F3EF', '#FAF9F6'], direction: 'to-bottom-right' },
        colors: { title: '#1C1917', body: '#44403C', accent: '#A16207' },
        decorative: { serifDividers: true, ornateFrames: true },
        layout: { alignment: 'left', spacing: 'editorial' }
    },
    natural: {
        fonts: { title: { family: 'Merriweather', weight: 700 }, body: { family: 'Inter', weight: 400 } },
        background: { type: 'solid', color: '#F7F3E9' },
        colors: { title: '#3F2E1E', body: '#5C4033', accent: '#84A98C' },
        decorative: { paperTextures: true, handDrawnLines: true },
        layout: { alignment: 'center', spacing: 'natural' }
    },
    organic: {
        fonts: { title: { family: 'Merriweather', weight: 700 }, body: { family: 'Inter', weight: 400 } },
        background: { type: 'solid', color: '#F9F7F3' },
        colors: { title: '#3F2E1E', body: '#5C4033', accent: '#84A98C' },
        decorative: { paperTextures: true, handDrawnLines: true },
        layout: { alignment: 'center', spacing: 'natural' }
    },
    creative: {
        fonts: { title: { family: 'Space Grotesk', weight: 700 }, body: { family: 'Inter', weight: 400 } },
        background: { type: 'gradient', colors: ['#1D2671', '#C33764'], direction: 'diagonal' },
        colors: { title: '#FFFFFF', body: '#F8FAFC', accent: '#F472B6' },
        decorative: { abstractShapes: true, asymmetricLayouts: true },
        layout: { alignment: 'center', spacing: 'variable' }
    },
    artistic: {
        fonts: { title: { family: 'Space Grotesk', weight: 700 }, body: { family: 'Inter', weight: 400 } },
        background: { type: 'gradient', colors: ['#C33764', '#1D2671'], direction: 'radial' },
        colors: { title: '#FFFFFF', body: '#F8FAFC', accent: '#F472B6' },
        decorative: { abstractShapes: true, asymmetricLayouts: true },
        layout: { alignment: 'center', spacing: 'variable' }
    },
    minimal: {
        fonts: { title: { family: 'Inter', weight: 600 }, body: { family: 'Inter', weight: 400 } },
        background: { type: 'solid', color: '#F8FAFC' },
        colors: { title: '#0F172A', body: '#64748B', accent: '#6366F1' },
        decorative: { thinDividers: true },
        layout: { alignment: 'center', spacing: 'generous' }
    }
};

const PLATFORM_SPECS = {
    general: { aspectRatio: '16:9', width: 1920, height: 1080 },
    instagram: { aspectRatio: '1:1', width: 1080, height: 1080 },
    linkedin: { aspectRatio: '1.91:1', width: 1200, height: 627 },
    twitter: { aspectRatio: '16:9', width: 1200, height: 675 },
    facebook: { aspectRatio: '1.91:1', width: 1200, height: 627 }
};

function getTemplate(platform, tone) {
    const toneConfig = TEMPLATE_REGISTRY[tone] || TEMPLATE_REGISTRY.minimal;
    const platformSpec = PLATFORM_SPECS[platform] || PLATFORM_SPECS.general;
    return { ...toneConfig, platform: platformSpec };
}

function renderTemplateHTML(platform, tone) {
    const template = getTemplate(platform, tone);
    const { width, height } = template.platform;
    
    const bgStyle = template.background.type === 'gradient'
        ? `background: linear-gradient(${template.background.direction === 'diagonal' ? '135deg' : template.background.direction === 'to-bottom-right' ? 'to bottom right' : 'to bottom'}, ${template.background.colors.join(', ')});`
        : `background-color: ${template.background.color};`;
    
    const fonts = Array.from(new Set([
        template.fonts.title.family,
        template.fonts.body.family
    ])).map(f => f.replace(/\s+/g, '+')).join('&family=');
    
    const fontWeights = Array.from(new Set([
        template.fonts.title.weight,
        template.fonts.body.weight
    ])).join(';');
    
    const decorativeHTML = generateDecorativeElements(template.decorative, template.colors.accent);
    
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${platform} - ${tone}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=${fonts}:wght@${fontWeights}&display=swap" rel="stylesheet">
    <style>
        body { 
            font-family: '${template.fonts.body.family}', sans-serif;
            width: ${width}px;
            height: ${height}px;
            margin: 0 auto;
        }
        .template-bg {
            ${bgStyle}
        }
        .title-font {
            font-family: '${template.fonts.title.family}', sans-serif;
            font-weight: ${template.fonts.title.weight};
            color: ${template.colors.title};
        }
        .body-font {
            font-family: '${template.fonts.body.family}', sans-serif;
            font-weight: ${template.fonts.body.weight};
            color: ${template.colors.body};
        }
    </style>
</head>
<body class="template-bg w-screen h-screen overflow-hidden">
    ${decorativeHTML}
    <div class="container mx-auto px-${template.layout.spacing === 'generous' ? '32' : template.layout.spacing === 'large' ? '24' : '16'} py-${template.layout.spacing === 'generous' ? '32' : template.layout.spacing === 'large' ? '24' : '16'}">
        <div class="${template.layout.alignment === 'left' ? 'text-left' : 'text-center'}">
            <h1 class="title-font text-6xl mb-8">TITLE_SLOT</h1>
            <p class="body-font text-2xl leading-relaxed max-w-3xl ${template.layout.alignment === 'left' ? '' : 'mx-auto'}">BODY_SLOT</p>
        </div>
    </div>
</body>
</html>`;
}

function generateDecorativeElements(decorative, accentColor) {
    let html = '';
    
    if (decorative.cards) {
        html += `<div class="absolute top-20 left-20 w-64 h-48 bg-white/90 rounded-lg shadow-lg"></div>`;
    }
    if (decorative.dividers || decorative.thinDividers) {
        html += `<div class="absolute top-1/2 left-0 w-full h-px bg-current opacity-20" style="color: ${accentColor};"></div>`;
    }
    if (decorative.accentBars || decorative.heavyDividers) {
        html += `<div class="absolute left-0 top-0 w-2 h-full" style="background: ${accentColor};"></div>`;
    }
    if (decorative.blobs) {
        html += `<div class="absolute top-10 right-10 w-48 h-48 rounded-full opacity-20 blur-3xl" style="background: ${accentColor};"></div>`;
    }
    if (decorative.colorBlocks) {
        html += `<div class="absolute bottom-0 right-0 w-1/3 h-1/4 opacity-30" style="background: ${accentColor};"></div>`;
    }
    if (decorative.ornateFrames) {
        html += `<div class="absolute inset-4 border-2 opacity-30" style="border-color: ${accentColor};"></div>`;
    }
    if (decorative.abstractShapes) {
        html += `<div class="absolute top-1/4 right-1/4 w-32 h-32 transform rotate-45 opacity-20" style="background: ${accentColor};"></div>`;
    }
    
    return html;
}

module.exports = { TEMPLATE_REGISTRY, PLATFORM_SPECS, getTemplate, renderTemplateHTML };
