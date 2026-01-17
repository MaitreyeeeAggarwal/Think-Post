const TEMPLATE_SYSTEM = {
    'presentation-slide-minimal-academic': {
        platform: 'presentation-slide',
        style: 'minimal-academic',
        aspectRatio: '16:9',
        dimensions: { width: 1920, height: 1080 },
        background: {
            type: 'gradient',
            colors: ['#F8F9FA', '#E9ECEF'],
            direction: 'to-bottom-right'
        },
        fonts: {
            heading: { family: 'Georgia', weight: 400 },
            body: { family: 'Georgia', weight: 400 }
        },
        colors: {
            title: '#1A1A1A',
            body: '#2D2D2D',
            accent: '#6C757D'
        },
        decorative: {
            topLine: { enabled: true, color: '#6C757D', height: 2, width: '30%' },
            bottomLine: { enabled: true, color: '#6C757D', height: 1, width: '30%' },
            leftMargin: { enabled: true, color: '#DEE2E6', width: 4 }
        },
        grid: {
            columns: 12,
            padding: 120,
            gap: 40,
            maxWidth: 1400
        }
    },
    'presentation-slide-modern-tech': {
        platform: 'presentation-slide',
        style: 'modern-tech',
        aspectRatio: '16:9',
        dimensions: { width: 1920, height: 1080 },
        background: {
            type: 'solid',
            color: '#0A0A0A'
        },
        fonts: {
            heading: { family: 'Inter', weight: 700 },
            body: { family: 'Inter', weight: 400 }
        },
        colors: {
            title: '#FFFFFF',
            body: '#E0E0E0',
            accent: '#00D4FF'
        },
        decorative: {
            accentBar: { enabled: true, color: '#00D4FF', width: 6, position: 'left' },
            gridLines: { enabled: true, color: '#1A1A1A', opacity: 0.3 },
            cornerAccent: { enabled: true, color: '#00D4FF', size: 200, position: 'top-right', opacity: 0.1 }
        },
        grid: {
            columns: 12,
            padding: 80,
            gap: 32,
            maxWidth: 1600
        }
    },
    'presentation-slide-editorial-luxury': {
        platform: 'presentation-slide',
        style: 'editorial-luxury',
        aspectRatio: '16:9',
        dimensions: { width: 1920, height: 1080 },
        background: {
            type: 'gradient',
            colors: ['#FAF9F6', '#F5F3EF'],
            direction: 'to-bottom'
        },
        fonts: {
            heading: { family: 'Playfair Display', weight: 700 },
            body: { family: 'Lora', weight: 400 }
        },
        colors: {
            title: '#2C1810',
            body: '#4A3A2A',
            accent: '#8B7355'
        },
        decorative: {
            ornateBorder: { enabled: true, color: '#8B7355', opacity: 0.2, thickness: 1 },
            decorativeLine: { enabled: true, color: '#8B7355', height: 3, width: '20%', pattern: 'dashed' },
            goldAccent: { enabled: true, color: '#D4AF37', size: 150, position: 'top-left', opacity: 0.15 }
        },
        grid: {
            columns: 10,
            padding: 100,
            gap: 48,
            maxWidth: 1500
        }
    },
    'instagram-post-minimal-academic': {
        platform: 'instagram-post',
        style: 'minimal-academic',
        aspectRatio: '1:1',
        dimensions: { width: 1080, height: 1080 },
        background: {
            type: 'solid',
            color: '#FFFFFF'
        },
        fonts: {
            heading: { family: 'Georgia', weight: 400 },
            body: { family: 'Georgia', weight: 400 }
        },
        colors: {
            title: '#1A1A1A',
            body: '#2D2D2D',
            accent: '#495057'
        },
        decorative: {
            topBorder: { enabled: true, color: '#495057', height: 4, width: '100%' },
            bottomBorder: { enabled: true, color: '#495057', height: 4, width: '100%' },
            centerLine: { enabled: true, color: '#DEE2E6', width: 1, orientation: 'vertical', position: '50%' }
        },
        grid: {
            columns: 8,
            padding: 80,
            gap: 32,
            maxWidth: 920
        }
    },
    'instagram-post-modern-tech': {
        platform: 'instagram-post',
        style: 'modern-tech',
        aspectRatio: '1:1',
        dimensions: { width: 1080, height: 1080 },
        background: {
            type: 'gradient',
            colors: ['#000000', '#1A1A2E'],
            direction: 'diagonal'
        },
        fonts: {
            heading: { family: 'Inter', weight: 700 },
            body: { family: 'Inter', weight: 400 }
        },
        colors: {
            title: '#FFFFFF',
            body: '#CCCCCC',
            accent: '#7C3AED'
        },
        decorative: {
            neonGlow: { enabled: true, color: '#7C3AED', blur: 40, position: 'center' },
            gridPattern: { enabled: true, color: '#2D2D2D', size: 60, opacity: 0.2 },
            cornerAccents: { enabled: true, color: '#7C3AED', size: 120, positions: ['top-left', 'bottom-right'], opacity: 0.3 }
        },
        grid: {
            columns: 8,
            padding: 64,
            gap: 24,
            maxWidth: 952
        }
    },
    'instagram-post-editorial-luxury': {
        platform: 'instagram-post',
        style: 'editorial-luxury',
        aspectRatio: '1:1',
        dimensions: { width: 1080, height: 1080 },
        background: {
            type: 'gradient',
            colors: ['#FFF8F0', '#FAF5E8'],
            direction: 'radial'
        },
        fonts: {
            heading: { family: 'Playfair Display', weight: 700 },
            body: { family: 'Lora', weight: 400 }
        },
        colors: {
            title: '#2C1810',
            body: '#5A4A3A',
            accent: '#B8860B'
        },
        decorative: {
            ornateFrame: { enabled: true, color: '#B8860B', thickness: 8, radius: 0 },
            decorativeCorner: { enabled: true, color: '#B8860B', size: 180, positions: ['top-left', 'bottom-right'], opacity: 0.2 },
            accentLines: { enabled: true, color: '#D4AF37', height: 2, positions: ['top', 'bottom'], width: '40%' }
        },
        grid: {
            columns: 8,
            padding: 72,
            gap: 40,
            maxWidth: 936
        }
    }
};

module.exports = TEMPLATE_SYSTEM;
