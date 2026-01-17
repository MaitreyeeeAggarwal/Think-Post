/**
 * Express Backend Server for Think Post Add-on
 * Listens on http://127.0.0.1:3001
 * 
 * Features:
 * - OpenAI API integration for AI-powered copy generation
 * - Fallback to deterministic text rewriting if OpenAI key is missing
 * - Support for "generate" and "rethink" modes
 */

// Load environment variables first
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { OpenAI } = require('openai');

const app = express();
const PORT = process.env.PORT || 3001;
// For Render deployment, use 0.0.0.0; for local dev, use 127.0.0.1
const HOST = process.env.HOST || (process.env.NODE_ENV === 'production' ? '0.0.0.0' : '127.0.0.1');

// Initialize OpenAI client if API key is available
let openai = null;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
if (OPENAI_API_KEY && OPENAI_API_KEY.trim() !== '') {
    try {
        openai = new OpenAI({
            apiKey: OPENAI_API_KEY
        });
        console.log('✅ OpenAI API client initialized');
    } catch (error) {
        console.warn('⚠️  Failed to initialize OpenAI client:', error.message);
        console.warn('   Falling back to deterministic text rewriting');
    }
} else {
    console.log('ℹ️  No OPENAI_API_KEY found in environment');
    console.log('   Using deterministic fallback for text generation');
}

// Middleware - Enable CORS with configurable origins
// Supports localhost development and production frontend URLs
const allowedOrigins = [
    'http://localhost:5173', // Vite dev server
    'http://localhost:3000', // Common React dev port
    'http://localhost:8080', // Alternative dev port
    'https://express.adobe.com',
    'https://new.express.adobe.com',
    'https://www.express.adobe.com',
];

// Add production frontend URL from environment if set
if (process.env.FRONTEND_URL) {
    allowedOrigins.push(process.env.FRONTEND_URL);
    // Also support www variant
    if (!process.env.FRONTEND_URL.includes('www.')) {
        allowedOrigins.push(process.env.FRONTEND_URL.replace('https://', 'https://www.'));
    }
}

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);
        
        if (allowedOrigins.indexOf(origin) !== -1 || process.env.NODE_ENV !== 'production') {
            // In development, allow localhost origins
            if (process.env.NODE_ENV !== 'production' && origin.includes('localhost')) {
                return callback(null, true);
            }
            // In production, only allow whitelisted origins
            if (allowedOrigins.indexOf(origin) !== -1) {
                return callback(null, true);
            }
        }
        callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true
}));

// Parse JSON bodies
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'ok',
        service: 'think-post-backend',
        timestamp: new Date().toISOString(),
        port: PORT,
        openaiAvailable: openai !== null
    });
});

// Simple root endpoint
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'Think Post Backend API',
        endpoints: {
            health: '/health',
            generate: '/generate',
            generateTemplate: '/api/generate-template'
        },
        openaiAvailable: openai !== null
    });
});

/**
 * Design Intelligence Helper Functions
 * Generate design metadata for Adobe Express templates
 */

/**
 * Get platform-specific post dimensions
 */
function getPlatformPostSize(platform) {
    const platformSizes = {
        instagram: { width: 1080, height: 1080 }, // Square post
        'instagram-story': { width: 1080, height: 1920 }, // Story
        linkedin: { width: 1200, height: 627 }, // LinkedIn post
        twitter: { width: 1200, height: 675 }, // Twitter/X post
        facebook: { width: 1200, height: 630 }, // Facebook post
        general: { width: 1200, height: 800 } // General/Poster
    };
    return platformSizes[platform] || platformSizes.general;
}

/**
 * Generate color palette based on tone and platform
 */
function generateColorPalette(tone, platform) {
    const colorSchemes = {
        professional: {
            primaryColor: '#1a73e8',
            secondaryColor: '#5f6368',
            accentColor: '#34a853',
            backgroundColor: '#ffffff'
        },
        business: {
            primaryColor: '#1976d2',
            secondaryColor: '#424242',
            accentColor: '#ff6f00',
            backgroundColor: '#f5f5f5'
        },
        friendly: {
            primaryColor: '#e91e63',
            secondaryColor: '#9c27b0',
            accentColor: '#ff9800',
            backgroundColor: '#fff9e6'
        },
        casual: {
            primaryColor: '#00acc1',
            secondaryColor: '#00897b',
            accentColor: '#ffb300',
            backgroundColor: '#f1f8e9'
        },
        energetic: {
            primaryColor: '#f44336',
            secondaryColor: '#ff5722',
            accentColor: '#ffeb3b',
            backgroundColor: '#fff3e0'
        },
        bold: {
            primaryColor: '#000000',
            secondaryColor: '#d32f2f',
            accentColor: '#ff1744',
            backgroundColor: '#ffffff'
        },
        playful: {
            primaryColor: '#9c27b0',
            secondaryColor: '#e91e63',
            accentColor: '#00bcd4',
            backgroundColor: '#fce4ec'
        },
        calm: {
            primaryColor: '#0288d1',
            secondaryColor: '#00acc1',
            accentColor: '#4caf50',
            backgroundColor: '#e3f2fd'
        },
        inspirational: {
            primaryColor: '#7b1fa2',
            secondaryColor: '#c2185b',
            accentColor: '#ff6f00',
            backgroundColor: '#f3e5f5'
        }
    };
    
    return colorSchemes[tone] || colorSchemes.professional;
}

/**
 * Generate font recommendations based on tone
 */
function generateFontStyles(tone) {
    const fontSchemes = {
        professional: {
            headingFont: 'Source Sans Pro Bold',
            bodyFont: 'Source Sans Pro Regular'
        },
        business: {
            headingFont: 'Montserrat Bold',
            bodyFont: 'Open Sans Regular'
        },
        friendly: {
            headingFont: 'Nunito Bold',
            bodyFont: 'Nunito Regular'
        },
        casual: {
            headingFont: 'Lato Bold',
            bodyFont: 'Lato Regular'
        },
        energetic: {
            headingFont: 'Bebas Neue Regular',
            bodyFont: 'Roboto Regular'
        },
        bold: {
            headingFont: 'Oswald Bold',
            bodyFont: 'Roboto Condensed Regular'
        },
        playful: {
            headingFont: 'Comfortaa Bold',
            bodyFont: 'Quicksand Regular'
        },
        calm: {
            headingFont: 'Raleway SemiBold',
            bodyFont: 'Lora Regular'
        },
        inspirational: {
            headingFont: 'Playfair Display Bold',
            bodyFont: 'Merriweather Regular'
        }
    };
    
    return fontSchemes[tone] || fontSchemes.professional;
}

/**
 * Generate content layout recommendations
 */
function generateContentLayout(platform, tone) {
    // Platform-specific layout preferences
    const platformLayouts = {
        instagram: {
            titlePosition: 'top',
            bodyTextPosition: 'center',
            imagePosition: 'center',
            ctaPosition: 'bottom'
        },
        linkedin: {
            titlePosition: 'top',
            bodyTextPosition: 'center',
            imagePosition: 'top',
            ctaPosition: 'bottom'
        },
        twitter: {
            titlePosition: 'top',
            bodyTextPosition: 'center',
            imagePosition: 'top',
            ctaPosition: 'bottom'
        },
        facebook: {
            titlePosition: 'top',
            bodyTextPosition: 'center',
            imagePosition: 'top',
            ctaPosition: 'bottom'
        }
    };
    
    const baseLayout = platformLayouts[platform] || {
        titlePosition: 'top',
        bodyTextPosition: 'center',
        imagePosition: 'center',
        ctaPosition: 'bottom'
    };
    
    // Tone-specific adjustments
    if (tone === 'bold' || tone === 'energetic') {
        baseLayout.titlePosition = 'center';
        baseLayout.imagePosition = 'background';
    }
    
    return baseLayout;
}

/**
 * Generate image frame recommendations
 */
function generateImageFrames(platform, tone) {
    const frames = [];
    
    // Platform-specific image needs
    if (platform === 'instagram') {
        frames.push({
            frameType: 'hero',
            aspectRatio: '1:1',
            placement: 'center'
        });
    } else if (platform === 'linkedin' || platform === 'twitter') {
        frames.push({
            frameType: 'hero',
            aspectRatio: '16:9',
            placement: 'top'
        });
        frames.push({
            frameType: 'supporting',
            aspectRatio: '4:3',
            placement: 'right'
        });
    } else {
        frames.push({
            frameType: 'hero',
            aspectRatio: '16:9',
            placement: 'center'
        });
    }
    
    // Tone-specific additions
    if (tone === 'energetic' || tone === 'bold') {
        frames.push({
            frameType: 'background',
            aspectRatio: 'full',
            placement: 'background'
        });
    }
    
    return frames.length > 0 ? frames : [{
        frameType: 'hero',
        aspectRatio: '16:9',
        placement: 'center'
    }];
}

/**
 * Generate hashtags based on content and platform
 */
function generateHashtags(rawText, platform, tone) {
    // Extract key words
    const words = rawText.toLowerCase().split(/\s+/).filter(w => w.length > 3);
    const uniqueWords = [...new Set(words)].slice(0, 5);
    
    // Platform-specific hashtag conventions
    const platformHashtags = {
        instagram: uniqueWords.map(w => `#${w}`),
        twitter: uniqueWords.slice(0, 2).map(w => `#${w}`),
        linkedin: uniqueWords.slice(0, 3).map(w => `#${w}`),
        facebook: uniqueWords.slice(0, 2).map(w => `#${w}`)
    };
    
    // Add tone-specific tags
    const toneTags = {
        professional: ['#professional', '#business'],
        business: ['#business', '#strategy'],
        energetic: ['#energetic', '#vibrant'],
        bold: ['#bold', '#powerful']
    };
    
    const tags = platformHashtags[platform] || platformHashtags.instagram;
    const toneTagsToAdd = toneTags[tone] || [];
    
    return [...tags, ...toneTagsToAdd].slice(0, platform === 'instagram' ? 10 : 5);
}

/**
 * Deterministic fallback text rewriting logic
 * Creates structured content from raw input without AI
 */
function deterministicGenerate(rawText, platform, tone, mode) {
    // Extract key phrases and words
    const words = rawText.split(/\s+/).filter(w => w.length > 0);
    const sentences = rawText.split(/[.!?]+/).filter(s => s.trim().length > 0);
    
    // Platform-specific adaptations
    const platformMaxLengths = {
        instagram: { heading: 40, subheading: 60, body: 400 },
        twitter: { heading: 35, subheading: 50, body: 280 },
        linkedin: { heading: 60, subheading: 80, body: 500 },
        facebook: { heading: 50, subheading: 70, body: 450 },
        general: { heading: 60, subheading: 80, body: 500 }
    };
    
    const limits = platformMaxLengths[platform] || platformMaxLengths.general;
    
    // Tone adaptations
    const tonePrefixes = {
        professional: ['Elevate', 'Transform', 'Optimize', 'Enhance'],
        business: ['Strategic', 'Innovative', 'Leading', 'Proven'],
        friendly: ['Hey', 'Welcome', 'Great', 'Awesome'],
        casual: ['Check this out', 'Here\'s the deal', 'Let\'s talk about'],
        energetic: ['🚀', '✨', '🎯'],
        bold: ['BREAKTHROUGH', 'REVOLUTIONARY', 'GAME-CHANGER'],
        inspirational: ['Unlock your potential', 'Achieve greatness', 'Reach new heights']
    };
    
    const prefixes = tonePrefixes[tone] || tonePrefixes.professional;
    const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
    
    // Generate heading (use first key phrase or sentence)
    let heading = sentences[0] || words.slice(0, 6).join(' ');
    heading = heading.trim();
    if (heading.length > limits.heading) {
        heading = heading.substring(0, limits.heading - 3) + '...';
    }
    if (mode === 'rethink') {
        // Vary the heading structure
        const variations = [
            heading,
            `${prefix} ${heading}`,
            heading.toUpperCase(),
            heading.split(' ').slice(0, 4).join(' ')
        ];
        heading = variations[Math.floor(Math.random() * variations.length)];
    }
    
    // Generate subheading (expand on heading)
    let subheading = sentences[1] || sentences[0] || words.slice(6, 15).join(' ');
    subheading = subheading.trim();
    if (subheading.length > limits.subheading) {
        subheading = subheading.substring(0, limits.subheading - 3) + '...';
    }
    if (mode === 'rethink' && sentences.length > 1) {
        subheading = sentences[2] || subheading;
    }
    
    // Generate body (use remaining content or expand)
    let body = sentences.slice(2).join('. ') || sentences.slice(1).join('. ') || rawText;
    body = body.trim();
    if (body.length > limits.body) {
        body = body.substring(0, limits.body - 3) + '...';
    }
    if (mode === 'rethink') {
        // Reorder sentences for variation
        const bodySentences = body.split(/[.!?]+/).filter(s => s.trim().length > 0);
        if (bodySentences.length > 1) {
            // Shuffle some sentences
            const shuffled = [...bodySentences];
            for (let i = shuffled.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
            }
            body = shuffled.join('. ') + '.';
        }
    }
    
    // Generate caption (shorter version of body or subheading)
    const caption = (subheading || body).substring(0, 120).trim();
    
    // Generate hashtags
    const hashtags = generateHashtags(rawText, platform, tone);
    
    // Generate design intelligence
    const postSize = getPlatformPostSize(platform);
    const colorPalette = generateColorPalette(tone, platform);
    const fontStyles = generateFontStyles(tone);
    const contentLayout = generateContentLayout(platform, tone);
    const imageFrames = generateImageFrames(platform, tone);
    
    // Clean all output - remove any placeholder words
    let finalHeading = (heading || '').replace(/\b(sample|example|placeholder|your|lorem)\b/gi, '').trim();
    let finalSubheading = (subheading || '').replace(/\b(sample|example|placeholder|your|lorem)\b/gi, '').trim();
    
    // Generate from raw input if empty after cleaning
    if (!finalHeading) {
        finalHeading = words.slice(0, 5).join(' ') || rawText.substring(0, Math.min(limits.heading, 30));
    }
    if (!finalSubheading) {
        finalSubheading = words.slice(5, 12).join(' ') || rawText.substring(30, Math.min(60, rawText.length));
    }
    
    return {
        heading: finalHeading,
        subheading: finalSubheading,
        body: body || rawText.substring(0, limits.body),
        caption: caption || finalSubheading.substring(0, 120),
        hashtags: hashtags,
        // Design intelligence
        postSize: postSize,
        colorPalette: colorPalette,
        fontStyles: fontStyles,
        contentLayout: contentLayout,
        imageFrames: imageFrames
    };
}

/**
 * Generate content using OpenAI API
 */
async function generateWithOpenAI(rawText, platform, tone, mode) {
    if (!openai) {
        throw new Error('OpenAI client not initialized');
    }
    
    const systemPrompt = `You are a senior brand copywriter and design strategist creating content and design intelligence for Adobe Express users.

Your task is to transform raw thoughts into polished, platform-appropriate marketing copy AND generate design metadata that Adobe Express can use to drive templates, layouts, fonts, and colors.

CRITICAL REQUIREMENTS:

TEXT ANALYSIS & GENERATION:
1. First, analyze the user's intent and key message from their raw input
2. Generate four distinct text elements:
   - TITLE: Concise, attention-grabbing headline (keep under 60 characters when possible)
   - BODY: Main paragraph content, platform-appropriate length and style
   - CAPTION: Short caption (under 120 characters) for social platforms
   - HASHTAGS: Array of 3-10 platform-appropriate hashtags (Instagram: 5-10, LinkedIn/Twitter: 3-5)

PLATFORM ADAPTATION:
3. Adapt to the specified PLATFORM:
   - Instagram: Visual-first, concise, hashtag-friendly language, square format (1080x1080)
   - LinkedIn: Professional, thought-leadership tone, wide format (1200x627)
   - Twitter/X: Punchy, concise, conversational, wide format (1200x675)
   - Facebook: Community-focused, engaging, wide format (1200x630)
   - General: Balanced, versatile approach

TONE MATCHING:
4. Match the TONE exactly:
   - Professional: Clear, authoritative, polished
   - Business: Strategic, data-driven, results-oriented
   - Friendly: Warm, approachable, conversational
   - Casual: Relaxed, informal, relatable
   - Energetic: Dynamic, action-oriented, exciting
   - Bold: Strong, confident, attention-grabbing
   - Inspirational: Motivational, uplifting, empowering

DESIGN INTELLIGENCE (REQUIRED):
5. Generate platform-specific POST SIZE (width x height in pixels)
6. Generate COLOR PALETTE (HEX codes only):
   - primaryColor: Main brand/action color
   - secondaryColor: Supporting color
   - accentColor: Highlight/emphasis color
   - backgroundColor: Background/base color
7. Generate FONT STYLES (Adobe Express-compatible font names as strings):
   - headingFont: Font for titles/headings
   - bodyFont: Font for body text
8. Generate CONTENT LAYOUT (position keywords: "top", "center", "bottom", "left", "right"):
   - titlePosition: Where title should be placed
   - bodyTextPosition: Where body text should be placed
   - imagePosition: Where images should be placed
   - ctaPosition: Where call-to-action should be placed
9. Generate IMAGE FRAMES (array of image placeholder guidance):
   - frameType: "hero", "background", "supporting"
   - aspectRatio: "1:1", "16:9", "4:3", "full"
   - placement: "top", "center", "bottom", "left", "right", "background"

OUTPUT FORMAT:
10. ${mode === 'rethink' ? 'VARY the phrasing, rhythm, and structure while preserving the core message. Do NOT repeat previous output.' : 'Create the first version with clear, engaging copy.'}
11. Return ONLY valid JSON in this exact format (no markdown, no code blocks, no text outside JSON):
{
  "heading": "...",
  "subheading": "...",
  "body": "...",
  "caption": "...",
  "hashtags": ["#tag1", "#tag2"],
  "postSize": { "width": 1080, "height": 1080 },
  "colorPalette": {
    "primaryColor": "#1a73e8",
    "secondaryColor": "#5f6368",
    "accentColor": "#34a853",
    "backgroundColor": "#ffffff"
  },
  "fontStyles": {
    "headingFont": "Source Sans Pro Bold",
    "bodyFont": "Source Sans Pro Regular"
  },
  "contentLayout": {
    "titlePosition": "top",
    "bodyTextPosition": "center",
    "imagePosition": "center",
    "ctaPosition": "bottom"
  },
  "imageFrames": [
    {
      "frameType": "hero",
      "aspectRatio": "1:1",
      "placement": "center"
    }
  ]
}

CRITICAL: Return ONLY the JSON object. No explanations, no markdown, no code blocks.`;

    const userPrompt = `Raw thoughts: "${rawText}"

Platform: ${platform}
Tone: ${tone}
Mode: ${mode === 'rethink' ? 'Rethink - create a fresh variation with different phrasing' : 'Generate - create the first version'}

Generate the structured copy now.`;

    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini', // Using cost-effective model
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
            ],
            temperature: mode === 'rethink' ? 0.8 : 0.7, // Higher temperature for rethink = more variation
            max_tokens: 500,
            response_format: { type: 'json_object' }
        });

        const responseText = completion.choices[0].message.content;
        let result;
        
        try {
            result = JSON.parse(responseText);
        } catch (parseError) {
            // Try to extract JSON if wrapped in markdown
            const jsonMatch = responseText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                result = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('Failed to parse OpenAI response as JSON');
            }
        }

        // Validate required text fields
        if (!result.heading || !result.subheading || !result.body) {
            throw new Error('OpenAI response missing required text fields');
        }

        // Ensure design intelligence fields exist (provide defaults if missing)
        const defaultPostSize = getPlatformPostSize(platform);
        const defaultColors = generateColorPalette(tone, platform);
        const defaultFonts = generateFontStyles(tone);
        const defaultLayout = generateContentLayout(platform, tone);
        const defaultFrames = generateImageFrames(platform, tone);

        return {
            heading: String(result.heading).trim(),
            subheading: String(result.subheading).trim(),
            body: String(result.body).trim(),
            caption: result.caption ? String(result.caption).trim() : String(result.subheading || result.heading).substring(0, 120).trim(),
            hashtags: Array.isArray(result.hashtags) ? result.hashtags.map(h => String(h).trim()) : generateHashtags(rawText, platform, tone),
            // Design intelligence with fallbacks
            postSize: result.postSize && result.postSize.width && result.postSize.height 
                ? { width: Number(result.postSize.width), height: Number(result.postSize.height) }
                : defaultPostSize,
            colorPalette: result.colorPalette && result.colorPalette.primaryColor
                ? {
                    primaryColor: String(result.colorPalette.primaryColor).trim(),
                    secondaryColor: String(result.colorPalette.secondaryColor || defaultColors.secondaryColor).trim(),
                    accentColor: String(result.colorPalette.accentColor || defaultColors.accentColor).trim(),
                    backgroundColor: String(result.colorPalette.backgroundColor || defaultColors.backgroundColor).trim()
                }
                : defaultColors,
            fontStyles: result.fontStyles && result.fontStyles.headingFont
                ? {
                    headingFont: String(result.fontStyles.headingFont).trim(),
                    bodyFont: String(result.fontStyles.bodyFont || defaultFonts.bodyFont).trim()
                }
                : defaultFonts,
            contentLayout: result.contentLayout && result.contentLayout.titlePosition
                ? {
                    titlePosition: String(result.contentLayout.titlePosition).trim(),
                    bodyTextPosition: String(result.contentLayout.bodyTextPosition || defaultLayout.bodyTextPosition).trim(),
                    imagePosition: String(result.contentLayout.imagePosition || defaultLayout.imagePosition).trim(),
                    ctaPosition: String(result.contentLayout.ctaPosition || defaultLayout.ctaPosition).trim()
                }
                : defaultLayout,
            imageFrames: Array.isArray(result.imageFrames) && result.imageFrames.length > 0
                ? result.imageFrames.map(frame => ({
                    frameType: String(frame.frameType || 'hero').trim(),
                    aspectRatio: String(frame.aspectRatio || '16:9').trim(),
                    placement: String(frame.placement || 'center').trim()
                }))
                : defaultFrames
        };
    } catch (error) {
        console.error('OpenAI API error:', error.message);
        throw error;
    }
}

// POST /generate endpoint - Accepts { rawText, platform, tone, mode }
app.post('/generate', async (req, res) => {
    try {
        const { rawText, platform, tone, mode } = req.body;

        // Validate request
        if (!rawText || typeof rawText !== 'string' || rawText.trim().length === 0) {
            return res.status(400).json({
                error: 'Invalid request',
                message: 'rawText is required and must be a non-empty string'
            });
        }

        const validatedPlatform = platform || 'general';
        const validatedTone = tone || 'professional';
        const validatedMode = (mode === 'rethink' || mode === 'generate') ? mode : 'generate';

        console.log(`[${new Date().toISOString()}] Processing /generate request:`);
        console.log(`  Mode: ${validatedMode}`);
        console.log(`  Platform: ${validatedPlatform}, Tone: ${validatedTone}`);
        console.log(`  Raw text: "${rawText.substring(0, 50)}..."`);

        const startTime = Date.now();
        let result;

        // Try OpenAI first, fallback to deterministic
        try {
            if (openai) {
                result = await generateWithOpenAI(rawText, validatedPlatform, validatedTone, validatedMode);
                console.log(`  ✅ Generated using OpenAI (${Date.now() - startTime}ms)`);
            } else {
                throw new Error('OpenAI not available');
            }
        } catch (openaiError) {
            console.log(`  ⚠️  OpenAI failed, using fallback: ${openaiError.message}`);
            result = deterministicGenerate(rawText, validatedPlatform, validatedTone, validatedMode);
            console.log(`  ✅ Generated using fallback (${Date.now() - startTime}ms)`);
        }

        const processingTime = Date.now() - startTime;

        res.status(200).json({
            heading: result.heading,
            subheading: result.subheading,
            body: result.body
        });

    } catch (error) {
        console.error(`[${new Date().toISOString()}] Error in /generate:`, error);
        res.status(500).json({
            error: 'Internal server error',
            message: error.message || 'Failed to generate content'
        });
    }
});

/**
 * Generate copy for replacing placeholder text
 * Returns heading, subheading, and footer (no body text)
 */
async function generateCopyForPlaceholders(rawText, platform, tone, style, mode) {
    if (!openai) {
        // Use deterministic fallback
        const result = deterministicGenerate(rawText, platform, tone || style, mode);
        
        // Clean all text to remove placeholder words - NEVER return "Sample" or "Your"
        let cleanHeading = result.heading.replace(/\b(sample|example|placeholder|your|lorem)\b/gi, '').trim();
        let cleanSubheading = result.subheading.replace(/\b(sample|example|placeholder|your|lorem)\b/gi, '').trim();
        
        // Generate from input if empty after cleaning
        if (!cleanHeading) {
            const words = rawText.split(/\s+/).filter(w => w.length > 2).slice(0, 5);
            cleanHeading = words.join(' ') || rawText.substring(0, 40).trim();
        }
        if (!cleanSubheading) {
            const words = rawText.split(/\s+/).filter(w => w.length > 2).slice(5, 10);
            cleanSubheading = words.join(' ') || rawText.substring(40, 80).trim();
        }
        
        const cleanFooter = (result.caption || cleanSubheading).replace(/\b(sample|example|placeholder|your|lorem)\b/gi, '').trim().substring(0, 80);
        
        return {
            heading: cleanHeading,
            subheading: cleanSubheading,
            footer: cleanFooter
        };
    }

    const systemPrompt = `You are a professional copywriter generating final copy for direct insertion into design templates.

CRITICAL RULES:
1. Generate ONLY final, ready-to-use copy - NEVER use placeholder words like "Sample", "Example", "Lorem", or meta-commentary
2. All output must be production-ready text that appears naturally in finished designs
3. No explanations, no notes, no placeholder language
4. Output text only - no markdown, no JSON structure outside the required format

TEXT REQUIREMENTS:
- HEADING: Short, impactful, platform-appropriate (under 60 characters). Must be compelling and direct.
- SUBHEADING: Supports the heading, adds context or value (under 80 characters). Slightly longer than heading.
- FOOTER: Optional supporting line - can be a subtle CTA, attribution, tagline, or brief closing thought (under 80 characters). Leave empty if not needed.

PLATFORM ADAPTATION:
- Instagram: Visual-first, concise, engaging
- LinkedIn: Professional, thought-leadership, polished
- Twitter/X: Punchy, conversational, attention-grabbing
- Facebook: Community-focused, engaging, relatable
- General: Balanced, versatile approach

TONE MATCHING:
- Professional: Clear, authoritative, polished
- Business: Strategic, results-oriented
- Friendly: Warm, approachable
- Casual: Relaxed, informal
- Energetic: Dynamic, exciting
- Bold: Strong, confident
- Inspirational: Motivational, uplifting

MODE:
${mode === 'rethink' ? 'Create a fresh variation with different phrasing while preserving meaning. Vary word choice, structure, and rhythm.' : 'Generate the first version with clear, engaging copy.'}

Return ONLY valid JSON in this exact format (no markdown, no code blocks):
{
  "heading": "Final heading text here",
  "subheading": "Final subheading text here",
  "footer": "Final footer text here or empty string"
}`;

    const userPrompt = `Raw input: "${rawText}"

Platform: ${platform}
Tone/Style: ${tone || style}
Mode: ${mode}

Generate heading, subheading, and footer now.`;

    try {
        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
            ],
            temperature: mode === 'rethink' ? 0.8 : 0.7,
            max_tokens: 300,
            response_format: { type: 'json_object' }
        });

        const responseText = completion.choices[0].message.content;
        let result;
        
        try {
            result = JSON.parse(responseText);
        } catch (parseError) {
            const jsonMatch = responseText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                result = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('Failed to parse OpenAI response as JSON');
            }
        }

        // Validate and clean output
        const heading = String(result.heading || '').trim();
        const subheading = String(result.subheading || '').trim();
        const footer = String(result.footer || '').trim();

        // Ensure no placeholder words
        if (heading.toLowerCase().includes('sample') || 
            heading.toLowerCase().includes('placeholder') ||
            heading.toLowerCase().includes('example')) {
            throw new Error('Generated heading contains placeholder language');
        }

        // Clean output - ensure no placeholder words ever appear
        let finalHeading = heading || '';
        let finalSubheading = subheading || '';
        let finalFooter = footer || '';
        
        // Remove placeholder words completely
        finalHeading = finalHeading.replace(/\b(sample|example|placeholder|your|lorem)\b/gi, '').trim();
        finalSubheading = finalSubheading.replace(/\b(sample|example|placeholder|your|lorem)\b/gi, '').trim();
        finalFooter = finalFooter.replace(/\b(sample|example|placeholder|your|lorem)\b/gi, '').trim();
        
        // If empty, generate from input
        if (!finalHeading) {
            const words = rawText.split(/\s+/).filter(w => w.length > 2).slice(0, 5);
            finalHeading = words.join(' ') || rawText.substring(0, 40).trim();
        }
        if (!finalSubheading) {
            const words = rawText.split(/\s+/).filter(w => w.length > 2).slice(5, 10);
            finalSubheading = words.join(' ') || rawText.substring(40, 80).trim();
        }
        
        return {
            heading: finalHeading,
            subheading: finalSubheading,
            footer: finalFooter
        };
    } catch (error) {
        console.error('OpenAI copy generation error:', error.message);
        // Fallback to deterministic - clean all placeholder words
        const result = deterministicGenerate(rawText, platform, tone || style, mode);
        
        let cleanHeading = result.heading.replace(/\b(sample|example|placeholder|your|lorem)\b/gi, '').trim();
        let cleanSubheading = result.subheading.replace(/\b(sample|example|placeholder|your|lorem)\b/gi, '').trim();
        
        // Generate from input if empty
        if (!cleanHeading) {
            const words = rawText.split(/\s+/).filter(w => w.length > 2).slice(0, 5);
            cleanHeading = words.join(' ') || rawText.substring(0, 40).trim();
        }
        if (!cleanSubheading) {
            const words = rawText.split(/\s+/).filter(w => w.length > 2).slice(5, 10);
            cleanSubheading = words.join(' ') || rawText.substring(40, 80).trim();
        }
        
        const cleanFooter = (result.caption || cleanSubheading).replace(/\b(sample|example|placeholder|your|lorem)\b/gi, '').trim().substring(0, 80);
        
        return {
            heading: cleanHeading,
            subheading: cleanSubheading,
            footer: cleanFooter
        };
    }
}

// POST /generate-copy endpoint - Generates copy for replacing placeholders
app.post('/generate-copy', async (req, res) => {
    try {
        const { rawText, platform, style, tone, mode } = req.body;

        // Validate request
        if (!rawText || typeof rawText !== 'string' || rawText.trim().length === 0) {
            return res.status(400).json({
                error: 'Invalid request',
                message: 'rawText is required and must be a non-empty string'
            });
        }

        const validatedPlatform = platform || 'general';
        const validatedTone = tone || style || 'professional';
        const validatedMode = (mode === 'rethink' || mode === 'generate') ? mode : 'generate';

        console.log(`[${new Date().toISOString()}] Processing /generate-copy request:`);
        console.log(`  Mode: ${validatedMode}`);
        console.log(`  Platform: ${validatedPlatform}, Tone/Style: ${validatedTone}`);
        console.log(`  Raw text: "${rawText.substring(0, 50)}..."`);

        const startTime = Date.now();
        const result = await generateCopyForPlaceholders(rawText, validatedPlatform, validatedTone, style, validatedMode);
        const processingTime = Date.now() - startTime;

        console.log(`  ✅ Generated copy (${processingTime}ms)`);

        res.status(200).json({
            heading: result.heading,
            subheading: result.subheading,
            footer: result.footer
        });

    } catch (error) {
        console.error(`[${new Date().toISOString()}] Error in /generate-copy:`, error);
        res.status(500).json({
            error: 'Internal server error',
            message: error.message || 'Failed to generate copy'
        });
    }
});

/**
 * Generate Design JSON for canvas rendering
 * Stage 2 AI - Design Intelligence (platform-aware design system)
 */
const { generateTemplateJSON } = require('./template-system');

async function generateDesignJSON(platform, tone, mode, titleContent, bodyContent) {
    // Use the strict template system for guaranteed visual completeness
    console.log(`🎨 Generating template for: platform=${platform}, tone=${tone}, title="${titleContent?.substring(0, 30)}...", body="${bodyContent?.substring(0, 30)}..."`);
    const templateJSON = generateTemplateJSON(platform, tone, titleContent, bodyContent);
    console.log(`✅ Template JSON generated:`, {
        canvasSize: `${templateJSON.canvas.width}×${templateJSON.canvas.height}`,
        background: templateJSON.canvas.background.type === 'gradient' 
            ? `gradient(${templateJSON.canvas.background.colors.join(', ')})` 
            : templateJSON.canvas.background.color,
        elementsCount: templateJSON.elements.length,
        hasTitle: !!templateJSON.text.title,
        hasBody: !!templateJSON.text.body
    });
    
    // Convert template JSON format to DesignJSON format expected by frontend
    const converted = {
        platform: platform,
        theme: `${platform}-${tone}`,
        colors: {
            background: templateJSON.canvas.background.type === 'gradient' 
                ? templateJSON.canvas.background.colors[0] 
                : templateJSON.canvas.background.color,
            heading: templateJSON.text.title.color,
            body: templateJSON.text.body.color,
            accent: getAccentFromElements(templateJSON.elements) || '#6366F1'
        },
        fonts: {
            heading: {
                family: templateJSON.text.title.font,
                size: templateJSON.text.title.size,
                weight: mapWeight(templateJSON.text.title.weight)
            },
            subheading: {
                family: templateJSON.text.title.font,
                size: Math.round(templateJSON.text.title.size * 0.65),
                weight: 'medium'
            },
            body: {
                family: templateJSON.text.body.font,
                size: templateJSON.text.body.size,
                weight: mapWeight(templateJSON.text.body.weight)
            },
            footer: {
                family: templateJSON.text.body.font,
                size: Math.round(templateJSON.text.body.size * 0.75),
                weight: 'regular'
            }
        },
        layout: {
            padding: 80,
            gap: 32,
            alignment: 'left',
            card: {
                enabled: true,
                radius: 24,
                opacity: 1.0
            }
        },
        elements: {
            divider: templateJSON.elements.some(e => e.role === 'accent' && e.height <= 4),
            accentShape: templateJSON.elements.some(e => e.role === 'frame') ? 'rounded-rectangle' : 'none'
        },
        visual_requirements: {
            minimum_components: 3,
            must_include_one_of: ['card'],
            must_include_one_of_secondary: ['divider']
        },
        hierarchy_enforcement: {
            primary_element: 'heading',
            secondary_element: 'body',
            primary_width_percent: 65,
            secondary_opacity: 0.85
        },
        // NEW: Include full template JSON for sandbox rendering
        templateJSON: templateJSON
    };
    
    console.log(`✅ Design JSON converted with templateJSON:`, {
        hasTemplateJSON: !!converted.templateJSON,
        templateJSONKeys: converted.templateJSON ? Object.keys(converted.templateJSON) : []
    });
    
    return converted;
}

function getAccentFromElements(elements) {
    const accentElement = elements.find(e => e.role === 'accent' || e.role === 'frame');
    return accentElement ? accentElement.color : null;
}

function mapWeight(weight) {
    const mapping = {
        'black': 'bold',
        'bold': 'bold',
        'semibold': 'medium',
        'medium': 'medium',
        'regular': 'regular'
    };
    return mapping[weight] || 'regular';
}

// Fallback design generation (uses template system)
function generateDesignFallback(platform, tone) {
    // Use template system for deterministic fallback
    const { generateTemplateJSON } = require('./template-system');
    const templateJSON = generateTemplateJSON(platform, tone, '{{TITLE}}', '{{BODY}}');
    
    // Convert to DesignJSON format
    return {
        platform: platform,
        theme: `${platform}-${tone}`,
        colors: {
            background: templateJSON.canvas.background.type === 'gradient' 
                ? templateJSON.canvas.background.colors[0] 
                : templateJSON.canvas.background.color,
            heading: templateJSON.text.title.color,
            body: templateJSON.text.body.color,
            accent: templateJSON.elements[0]?.color || '#6366F1'
        },
        fonts: {
            heading: { family: templateJSON.text.title.font, size: templateJSON.text.title.size, weight: 'bold' },
            subheading: { family: templateJSON.text.title.font, size: Math.round(templateJSON.text.title.size * 0.65), weight: 'medium' },
            body: { family: templateJSON.text.body.font, size: templateJSON.text.body.size, weight: 'regular' },
            footer: { family: templateJSON.text.body.font, size: Math.round(templateJSON.text.body.size * 0.75), weight: 'regular' }
        },
        layout: { padding: 80, gap: 32, alignment: 'left', card: { enabled: true, radius: 24, opacity: 1.0 } },
        elements: { divider: true, accentShape: 'rounded-rectangle' },
        visual_requirements: { minimum_components: 3, must_include_one_of: ['card'], must_include_one_of_secondary: ['divider'] },
        hierarchy_enforcement: { primary_element: 'heading', secondary_element: 'body', primary_width_percent: 65, secondary_opacity: 0.85 },
        templateJSON: templateJSON
    };
}

/**
 * Aesthetic Scoring System
 * Evaluates design quality based on professional design criteria
 * Returns score from 0-10 (minimum 8 required for passing)
 */
function scoreDesignAesthetics(design) {
    if (!design) {
        return {
            score: 0,
            maxScore: 10,
            passed: false,
            details: ['❌ Invalid design object']
        };
    }

    let score = 0;
    const details = [];

    // 1. Has Container (card/panel exists) - 2 points
    const hasContainer = design.layout?.card?.enabled === true;
    if (hasContainer) {
        score += 2;
        details.push('✅ Container (card enabled)');
    } else {
        details.push('❌ No container');
    }

    // 2. Has Contrast Block (accent shape or background panel) - 2 points
    const hasAccentShape = design.elements?.accentShape && design.elements.accentShape !== 'none';
    const hasContrastBackground = design.colors?.background && 
        design.colors.background !== '#FFFFFF' && 
        design.colors.background !== '#FFF' && 
        design.colors.background.toLowerCase() !== 'white';
    const hasContrastBlock = hasAccentShape || hasContrastBackground;
    if (hasContrastBlock) {
        score += 2;
        details.push(`✅ Contrast block (${hasAccentShape ? 'accent shape' : 'contrast background'})`);
    } else {
        details.push('❌ No contrast block');
    }

    // 3. Has Divider or Accent - 2 points
    const hasDivider = design.elements?.divider === true;
    const hasDividerOrAccent = hasDivider || hasAccentShape;
    if (hasDividerOrAccent) {
        score += 2;
        details.push(`✅ Divider or accent (${hasDivider ? 'divider' : 'accent shape'})`);
    } else {
        details.push('❌ No divider or accent');
    }

    // 4. Uses Whitespace Well (good spacing/padding) - 2 points
    const padding = design.layout?.padding || 0;
    const gap = design.layout?.gap || 0;
    const usesWhitespaceWell = padding >= 48 && gap >= 20;
    if (usesWhitespaceWell) {
        score += 2;
        details.push(`✅ Good whitespace (padding: ${padding}px, gap: ${gap}px)`);
    } else {
        details.push(`❌ Poor whitespace (padding: ${padding}px, gap: ${gap}px)`);
    }

    // 5. Clear Hierarchy (hierarchy enforcement applied) - 2 points
    const hierarchy = design.hierarchy_enforcement;
    const hasPrimaryElement = hierarchy?.primary_element && 
        (hierarchy.primary_element === 'heading' || hierarchy.primary_element === 'headline');
    const hasSecondaryElement = hierarchy?.secondary_element && 
        hierarchy.secondary_element === 'body';
    const hasWidthPercent = hierarchy?.primary_width_percent && 
        hierarchy.primary_width_percent >= 60 && hierarchy.primary_width_percent <= 80;
    const hasSecondaryOpacity = hierarchy?.secondary_opacity && 
        hierarchy.secondary_opacity >= 0.7 && hierarchy.secondary_opacity <= 0.95;
    const clearHierarchy = hasPrimaryElement && hasSecondaryElement && 
        (hasWidthPercent || hasSecondaryOpacity);
    if (clearHierarchy) {
        score += 2;
        details.push(`✅ Clear hierarchy (primary: ${hierarchy.primary_element}, secondary: ${hierarchy.secondary_element})`);
    } else {
        details.push('❌ Weak hierarchy');
    }

    return {
        score,
        maxScore: 10,
        passed: score >= 8,
        details
    };
}

/**
 * Fallback design generation (deterministic)
 */
function generateDesignFallback(platform, tone) {
    const platformConfigs = {
        instagram: {
            headingSize: 84,
            subheadingSize: 48,
            bodySize: 36,
            footerSize: 24,
            padding: 64,
            gap: 32,
            alignment: 'center',
            cardEnabled: true
        },
        linkedin: {
            headingSize: 56,
            subheadingSize: 36,
            bodySize: 28,
            footerSize: 20,
            padding: 80,
            gap: 28,
            alignment: 'left',
            cardEnabled: true
        },
        twitter: {
            headingSize: 64,
            subheadingSize: 40,
            bodySize: 30,
            footerSize: 22,
            padding: 56,
            gap: 24,
            alignment: 'center',
            cardEnabled: true
        },
        facebook: {
            headingSize: 68,
            subheadingSize: 42,
            bodySize: 32,
            footerSize: 24,
            padding: 72,
            gap: 28,
            alignment: 'center',
            cardEnabled: true
        },
        general: {
            headingSize: 72,
            subheadingSize: 42,
            bodySize: 32,
            footerSize: 22,
            padding: 64,
            gap: 24,
            alignment: 'center',
            cardEnabled: true
        }
    };

    const config = platformConfigs[platform] || platformConfigs.general;
    const toneColors = {
        professional: { bg: '#FFFFFF', heading: '#1A1A1A', body: '#4A4A4A', accent: '#0066CC' },
        business: { bg: '#F5F5F5', heading: '#1A1A1A', body: '#4A4A4A', accent: '#0066CC' },
        friendly: { bg: '#FFF9F0', heading: '#2D1810', body: '#5A4A3A', accent: '#FF6B35' },
        casual: { bg: '#FAFAFA', heading: '#1A1A1A', body: '#4A4A4A', accent: '#00B4D8' },
        energetic: { bg: '#1A1A2E', heading: '#FFFFFF', body: '#E0E0E0', accent: '#FF6B9D' },
        bold: { bg: '#0A0A0A', heading: '#FFFFFF', body: '#CCCCCC', accent: '#FF3366' },
        calm: { bg: '#F0F8FF', heading: '#2C3E50', body: '#5D6D7E', accent: '#3498DB' },
        elegant: { bg: '#FEFEFE', heading: '#1A1A1A', body: '#555555', accent: '#8B7355' }
    };

    const colors = toneColors[tone] || toneColors.professional;

    return {
        platform,
        theme: `${platform}-${tone}`,
        colors,
        fonts: {
            heading: { family: 'Poppins', size: config.headingSize, weight: 'bold' },
            subheading: { family: 'Poppins', size: config.subheadingSize, weight: 'medium' },
            body: { family: 'Inter', size: config.bodySize, weight: 'regular' },
            footer: { family: 'Inter', size: config.footerSize, weight: 'medium' }
        },
        layout: {
            padding: config.padding,
            gap: config.gap,
            alignment: config.alignment,
            card: {
                enabled: config.cardEnabled,
                radius: 32,
                opacity: 0.92
            }
        },
        elements: {
            divider: true,
            accentShape: 'rounded-rectangle'
        },
        visual_requirements: {
            minimum_components: 3,
            must_include_one_of: ['card'],
            must_include_one_of_secondary: ['divider']
        },
        hierarchy_enforcement: {
            primary_element: 'heading',
            secondary_element: 'body',
            primary_width_percent: 65,
            secondary_opacity: 0.85
        }
    };
}

// POST /generate-design endpoint - Design AI (Stage 2)
// Now uses template system: generates visual templates with explicit styling
app.post('/generate-design', async (req, res) => {
    try {
        const { platform, tone, mode, title, body } = req.body;

        const validatedPlatform = platform || 'general';
        const validatedTone = tone || 'professional';
        const validatedMode = (mode === 'rethink' || mode === 'generate') ? mode : 'generate';

        console.log(`[${new Date().toISOString()}] Processing /generate-design request:`);
        console.log(`  Platform: ${validatedPlatform}, Tone: ${validatedTone}, Mode: ${validatedMode}`);

        const startTime = Date.now();
        const maxRetries = 3; // Maximum regeneration attempts
        let design = null;
        let scoringResult = null;
        let attempts = 0;

        // Generate design with aesthetic scoring and retry logic
        while (attempts < maxRetries) {
            attempts++;
            design = await generateDesignJSON(validatedPlatform, validatedTone, validatedMode, title, body);
            scoringResult = scoreDesignAesthetics(design);

            console.log(`  📊 Aesthetic Score (attempt ${attempts}/${maxRetries}): ${scoringResult.score}/10`);
            scoringResult.details.forEach(detail => console.log(`    ${detail}`));

            // VALIDATION: Check visual completeness
            const hasVisibleBackground = design.colors.background !== '#FFFFFF' && 
                                       design.colors.background !== '#FFF' &&
                                       design.colors.background.toLowerCase() !== 'white' &&
                                       design.colors.background.toLowerCase() !== 'transparent';
            const hasExplicitFonts = design.fonts.heading.family !== 'inherit' && 
                                    design.fonts.heading.family !== 'default' &&
                                    design.fonts.heading.family !== 'sans-serif' &&
                                    design.fonts.body.family !== 'inherit' &&
                                    design.fonts.body.family !== 'default' &&
                                    design.fonts.body.family !== 'sans-serif';
            const hasExplicitColors = design.colors.heading !== 'inherit' && 
                                     design.colors.heading !== 'default' &&
                                     design.colors.body !== 'inherit' && 
                                     design.colors.body !== 'default';
            const hasDecorativeElements = (design.elements.divider ? 1 : 0) + 
                                        (design.elements.accentShape !== 'none' ? 1 : 0) >= 2;
            
            const isVisuallyComplete = hasVisibleBackground && hasExplicitFonts && 
                                      hasExplicitColors && hasDecorativeElements && scoringResult.passed;

            // If design is complete and passes scoring, accept it
            if (isVisuallyComplete) {
                console.log(`  ✅ Design is visually complete and passed scoring (${scoringResult.score}/10)`);
                break;
            }

            // If design is incomplete or score < 8, regenerate
            if (attempts < maxRetries) {
                const issues = [];
                if (!hasVisibleBackground) issues.push('background not visible');
                if (!hasExplicitFonts) issues.push('fonts not explicit');
                if (!hasExplicitColors) issues.push('colors not explicit');
                if (!hasDecorativeElements) issues.push('decorative elements missing');
                if (!scoringResult.passed) issues.push(`score ${scoringResult.score}/10 < 8`);
                
                console.log(`  ⚠️  Design incomplete or failed validation (${issues.join(', ')}), regenerating...`);
                await new Promise(resolve => setTimeout(resolve, 200));
            } else {
                console.log(`  ⚠️  Design after ${attempts} attempts - using best result (some validation issues may persist)`);
            }
        }

        const processingTime = Date.now() - startTime;

        // Include scoring metadata in response
        const response = {
            ...design,
            _metadata: {
                aesthetic_score: scoringResult.score,
                aesthetic_max_score: scoringResult.maxScore,
                aesthetic_passed: scoringResult.passed,
                attempts: attempts,
                processing_time_ms: processingTime
            }
        };

        console.log(`  ✅ Generated design (${processingTime}ms, ${attempts} attempt(s))`);
        console.log(`  📦 Response includes templateJSON:`, !!response.templateJSON);
        if (response.templateJSON) {
            console.log(`  📐 Template canvas: ${response.templateJSON.canvas.width}×${response.templateJSON.canvas.height}px`);
            console.log(`  🎨 Template background: ${response.templateJSON.canvas.background.type === 'gradient' ? 'gradient' : response.templateJSON.canvas.background.color}`);
            console.log(`  📦 Template elements: ${response.templateJSON.elements.length}`);
        }

        res.status(200).json(response);

    } catch (error) {
        console.error(`[${new Date().toISOString()}] Error in /generate-design:`, error);
        res.status(500).json({
            error: 'Internal server error',
            message: error.message || 'Failed to generate design'
        });
    }
});

// POST /api/generate-template endpoint - Full API endpoint with template structure
app.post('/api/generate-template', async (req, res) => {
    try {
        const { rawText, platform, tone, contentType, mode } = req.body;

        // Validate required field
        if (!rawText || typeof rawText !== 'string' || rawText.trim().length === 0) {
            return res.status(400).json({
                error: 'Invalid request',
                message: 'rawText is required and must be a non-empty string'
            });
        }

        // Set defaults for optional fields
        const validatedPlatform = platform || 'general';
        const validatedTone = tone || 'professional';
        const validatedContentType = contentType || 'general';
        const validatedMode = (mode === 'rethink' || mode === 'generate') ? mode : 'generate';

        console.log(`[${new Date().toISOString()}] Processing /api/generate-template request:`);
        console.log(`  Mode: ${validatedMode}`);
        console.log(`  rawText: "${rawText.substring(0, 50)}..."`);
        console.log(`  platform: ${validatedPlatform}, tone: ${validatedTone}, contentType: ${validatedContentType}`);

        const startTime = Date.now();
        let generatedContent;

        // Try OpenAI first, fallback to deterministic
        try {
            if (openai) {
                generatedContent = await generateWithOpenAI(rawText, validatedPlatform, validatedTone, validatedMode);
                console.log(`  ✅ Generated using OpenAI (${Date.now() - startTime}ms)`);
            } else {
                throw new Error('OpenAI not available');
            }
        } catch (openaiError) {
            console.log(`  ⚠️  OpenAI failed, using fallback: ${openaiError.message}`);
            generatedContent = deterministicGenerate(rawText, validatedPlatform, validatedTone, validatedMode);
            console.log(`  ✅ Generated using fallback (${Date.now() - startTime}ms)`);
        }

        // Build template structure with design intelligence
        const template = {
            content: {
                heading: generatedContent.heading,
                subheading: generatedContent.subheading,
                body: generatedContent.body,
                footer: generatedContent.caption || '' // Use caption as footer
            },
            // Extended text analysis
            textAnalysis: {
                title: generatedContent.heading,
                body: generatedContent.body,
                caption: generatedContent.caption || generatedContent.subheading,
                hashtags: generatedContent.hashtags || []
            },
            // Platform-aware post size
            postSize: generatedContent.postSize || getPlatformPostSize(validatedPlatform),
            // Color palette (use HEX colors)
            colorPalette: generatedContent.colorPalette || generateColorPalette(validatedTone, validatedPlatform),
            // Font style recommendations
            fontStyles: generatedContent.fontStyles || generateFontStyles(validatedTone),
            // Content layout analysis
            contentLayout: generatedContent.contentLayout || generateContentLayout(validatedPlatform, validatedTone),
            // Image frame indicators
            imageFrames: generatedContent.imageFrames || generateImageFrames(validatedPlatform, validatedTone),
            // Legacy fields (for backward compatibility)
            typography: {
                fontFamily: generatedContent.fontStyles?.bodyFont || 'Source Sans Pro Regular',
                fontWeight: 'medium',
                spacing: 'comfortable'
            },
            layout: {
                layoutId: generatedContent.contentLayout?.titlePosition === 'center' ? 'centered' : 'top-aligned'
            },
            color: {
                paletteId: 'custom', // Custom palette with actual colors
                primaryColor: generatedContent.colorPalette?.primaryColor || '#1a73e8',
                secondaryColor: generatedContent.colorPalette?.secondaryColor || '#5f6368',
                accentColor: generatedContent.colorPalette?.accentColor || '#34a853',
                backgroundColor: generatedContent.colorPalette?.backgroundColor || '#ffffff'
            }
        };

        const processingTime = Date.now() - startTime;

        res.status(200).json({
            success: true,
            template: template,
            metadata: {
                processingTimeMs: processingTime,
                platform: validatedPlatform,
                tone: validatedTone,
                contentType: validatedContentType,
                mode: validatedMode,
                source: openai ? 'openai' : 'fallback'
            }
        });
    } catch (error) {
        console.error(`[${new Date().toISOString()}] Error in /api/generate-template:`, error);
        res.status(500).json({
            error: 'Internal server error',
            message: error.message || 'Failed to generate template'
        });
    }
});

// Simple /api/process endpoint (as required for deployment setup)
app.post('/api/process', async (req, res) => {
    try {
        res.status(200).json({
            success: true,
            message: 'Processing complete',
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            error: 'Internal server error',
            message: error.message
        });
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'Not found',
        message: `Route ${req.method} ${req.path} not found`,
        availableEndpoints: ['/health', '/generate', '/generate-copy', '/generate-design', '/api/generate-template', '/api/process']
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(`[${new Date().toISOString()}] Unhandled error:`, err);
    res.status(500).json({
        error: 'Internal server error',
        message: err.message || 'An unexpected error occurred'
    });
});

// Start server
const server = app.listen(PORT, HOST, () => {
    console.log('='.repeat(60));
    console.log(`✅ Backend Server Started Successfully!`);
    console.log(`📍 Server listening on http://${HOST}:${PORT}`);
    console.log(`🌐 Also available at http://localhost:${PORT}`);
    console.log(`🏥 Health check: http://localhost:${PORT}/health`);
    console.log(`🎨 Generate endpoint: http://localhost:${PORT}/generate`);
    console.log(`📝 Generate copy endpoint: http://localhost:${PORT}/generate-copy`);
    console.log(`🎨 Generate design endpoint: http://localhost:${PORT}/generate-design`);
    console.log(`🎨 Full API endpoint: http://localhost:${PORT}/api/generate-template`);
    console.log(`🤖 OpenAI: ${openai ? '✅ Available' : '⚠️  Not configured (using fallback)'}`);
    if (!openai) {
        console.log(`   To enable OpenAI, add OPENAI_API_KEY to backend/.env`);
    }
    console.log(`📅 Started at: ${new Date().toISOString()}`);
    console.log('='.repeat(60));
});

// Handle server errors
server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`❌ ERROR: Port ${PORT} is already in use!`);
        console.error(`   Please stop the process using port ${PORT} or change PORT in .env`);
        console.error(`   To find the process: Get-NetTCPConnection -LocalPort ${PORT}`);
    } else {
        console.error('❌ Server error:', err);
    }
    process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down server...');
    server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
    });
});

process.on('SIGTERM', () => {
    console.log('\n🛑 Shutting down server...');
    server.close(() => {
        console.log('✅ Server closed');
        process.exit(0);
    });
});

// Keep process alive
process.on('uncaughtException', (err) => {
    console.error('❌ Uncaught Exception:', err);
    process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
    process.exit(1);
});
