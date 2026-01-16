const express = require('express');
const cors = require('cors');
const { generateTemplateData } = require('./utils/ai');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', service: 'PostCraft AI Backend' });
});

// Main endpoint: Generate template data
app.post('/generate-template', async (req, res) => {
    try {
        const { rawText, platform, tone } = req.body;

        // Validation
        if (!rawText || typeof rawText !== 'string' || rawText.trim().length === 0) {
            return res.status(400).json({
                error: 'ValidationError',
                message: 'rawText is required and must be a non-empty string'
            });
        }

        if (!platform || !['instagram', 'linkedin', 'twitter'].includes(platform)) {
            return res.status(400).json({
                error: 'ValidationError',
                message: 'platform must be one of: instagram, linkedin, twitter'
            });
        }

        if (!tone || !['professional', 'casual', 'creative'].includes(tone)) {
            return res.status(400).json({
                error: 'ValidationError',
                message: 'tone must be one of: professional, casual, creative'
            });
        }

        // Generate template data
        const templateData = await generateTemplateData(
            rawText.trim(),
            platform,
            tone
        );

        res.json(templateData);

    } catch (error) {
        console.error('Error generating template:', error);
        res.status(500).json({
            error: 'InternalServerError',
            message: 'Failed to generate template data',
            details: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        error: 'NotFound',
        message: 'Endpoint not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`PostCraft AI Backend running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
