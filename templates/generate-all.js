const fs = require('fs');
const path = require('path');
const { renderTemplateHTML } = require('./template-registry');

const PLATFORMS = ['general', 'instagram', 'linkedin', 'twitter', 'facebook'];
const TONES = ['professional', 'business', 'friendly', 'casual', 'energetic', 'exciting', 'calm', 'peaceful', 'bold', 'dramatic', 'elegant', 'sophisticated', 'natural', 'organic', 'creative', 'artistic', 'minimal'];

const outputDir = path.join(__dirname, 'generated');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

PLATFORMS.forEach(platform => {
    TONES.forEach(tone => {
        const html = renderTemplateHTML(platform, tone);
        const filename = `${platform}-${tone}.html`;
        const filepath = path.join(outputDir, filename);
        fs.writeFileSync(filepath, html);
        console.log(`Generated: ${filename}`);
    });
});

console.log(`\nGenerated ${PLATFORMS.length * TONES.length} templates in ${outputDir}`);
