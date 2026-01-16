// Adobe Express Add-on UI Controller
// Handles user interactions and coordinates with document.js

// DOM Elements
const contentInput = document.getElementById('content-input');
const platformSelect = document.getElementById('platform-select');
const toneButtons = document.querySelectorAll('.tone-button');
const generateBtn = document.getElementById('generate-btn');
const statusMessage = document.getElementById('status-message');

// State
let selectedTone = 'professional';

// Initialize tone selector
toneButtons.forEach(button => {
    button.addEventListener('click', () => {
        toneButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        selectedTone = button.dataset.tone;
    });
});

// Set default active tone
document.getElementById('tone-professional').classList.add('active');

// Show status message
function showStatus(message, type = 'info') {
    statusMessage.textContent = message;
    statusMessage.className = `status-message ${type}`;
    statusMessage.style.display = 'block';
    
    if (type === 'success') {
        setTimeout(() => {
            statusMessage.style.display = 'none';
        }, 3000);
    }
}

// Hide status message
function hideStatus() {
    statusMessage.style.display = 'none';
}

// Mock AI function - generates structured template data
// In production, this would call your backend API
async function generateTemplateData(rawText, platform, tone) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Extract key concepts
    const words = rawText.toLowerCase().split(/\s+/);
    const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'should', 'could', 'may', 'might', 'must', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them']);
    
    const wordFreq = {};
    words.forEach(word => {
        const cleanWord = word.replace(/[^\w]/g, '').toLowerCase();
        if (cleanWord.length > 3 && !stopWords.has(cleanWord)) {
            wordFreq[cleanWord] = (wordFreq[cleanWord] || 0) + 1;
        }
    });
    
    const keyConcepts = Object.entries(wordFreq)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([word]) => word);
    
    const mainConcept = keyConcepts[0] || 'update';
    const capitalized = mainConcept.charAt(0).toUpperCase() + mainConcept.slice(1);
    const conceptPhrase = keyConcepts.slice(0, 2).join(' and ') || 'these insights';
    
    // Detect intent
    const lowerText = rawText.toLowerCase();
    const announcementKeywords = ['announce', 'excited', 'proud', 'thrilled', 'launch', 'release', 'new', 'starting', 'beginning', 'today', 'finally'];
    const storyKeywords = ['happened', 'experience', 'journey', 'story', 'remember', 'when', 'once', 'learned', 'realized', 'discovered'];
    const opinionKeywords = ['think', 'believe', 'opinion', 'view', 'perspective', 'should', 'must', 'need', 'important', 'crucial', 'matter'];
    const promotionKeywords = ['check out', 'available', 'offer', 'sale', 'discount', 'deal', 'buy', 'purchase', 'get', 'try', 'download', 'sign up'];
    
    const intentScores = {
        announcement: announcementKeywords.filter(kw => lowerText.includes(kw)).length,
        story: storyKeywords.filter(kw => lowerText.includes(kw)).length,
        opinion: opinionKeywords.filter(kw => lowerText.includes(kw)).length,
        promotion: promotionKeywords.filter(kw => lowerText.includes(kw)).length
    };
    
    const intent = Object.keys(intentScores).reduce((a, b) => intentScores[a] > intentScores[b] ? a : b);
    
    // Generate headline
    const headlineMap = {
        announcement: {
            professional: `${capitalized}: Key Update`,
            casual: `New: ${capitalized}`,
            creative: `${capitalized} Launch`
        },
        story: {
            professional: `Reflection: ${capitalized}`,
            casual: `A Moment: ${capitalized}`,
            creative: `The ${capitalized} Story`
        },
        opinion: {
            professional: `Perspective: ${capitalized}`,
            casual: `Thought: ${capitalized}`,
            creative: `${capitalized} Insight`
        },
        promotion: {
            professional: `Opportunity: ${capitalized}`,
            casual: `Introducing: ${capitalized}`,
            creative: `${capitalized} Innovation`
        }
    };
    
    const headline = headlineMap[intent]?.[tone] || `${capitalized}: Update`;
    
    // Generate subheading
    const subheadingMap = {
        announcement: {
            professional: `Updates regarding ${conceptPhrase}`,
            casual: `What's new with ${conceptPhrase}`,
            creative: `Exploring ${conceptPhrase}`
        },
        story: {
            professional: `Lessons from ${conceptPhrase}`,
            casual: `Reflecting on ${conceptPhrase}`,
            creative: `The ${conceptPhrase} journey`
        },
        opinion: {
            professional: `Analysis of ${conceptPhrase}`,
            casual: `Thoughts on ${conceptPhrase}`,
            creative: `Perspective: ${conceptPhrase}`
        },
        promotion: {
            professional: `Exploring ${conceptPhrase}`,
            casual: `Check out ${conceptPhrase}`,
            creative: `Discover ${conceptPhrase}`
        }
    };
    
    const subheading = subheadingMap[intent]?.[tone] || `About ${conceptPhrase}`;
    
    // Generate body text - concise and brand-safe
    const bodyMap = {
        announcement: {
            professional: `We're sharing updates about ${conceptPhrase}. This development represents progress in our approach and requires careful consideration.`,
            casual: `Updates on ${conceptPhrase}. This represents meaningful progress worth sharing.`,
            creative: `${conceptPhrase} brings new possibilities. The potential impact is significant.`
        },
        story: {
            professional: `This experience with ${conceptPhrase} provided valuable insights. The key takeaway is the importance of focused execution and strategic planning.`,
            casual: `Working with ${conceptPhrase} taught valuable lessons. The journey involved careful planning and execution.`,
            creative: `The ${conceptPhrase} journey revealed important insights. Focus and execution were essential.`
        },
        opinion: {
            professional: `${conceptPhrase} requires increased attention. The underlying principles are relevant for addressing current industry challenges.`,
            casual: `${conceptPhrase} deserves more discussion. The principles involved are relevant now.`,
            creative: `${conceptPhrase} offers new perspectives. The concepts are worth exploring further.`
        },
        promotion: {
            professional: `This opportunity around ${conceptPhrase} addresses real needs. The potential impact is substantial for organizations willing to engage.`,
            casual: `Exploring ${conceptPhrase} offers real benefits. The impact potential is significant.`,
            creative: `${conceptPhrase} presents new opportunities. The benefits are worth exploring.`
        }
    };
    
    const body = bodyMap[intent]?.[tone] || `Content about ${conceptPhrase} and its implications.`;
    
    // Generate CTA
    const ctaMap = {
        instagram: {
            announcement: tone === 'professional' ? 'Share your thoughts in the comments' : 'Share your feedback below',
            story: 'Tag someone who would benefit',
            opinion: 'Share your perspective below',
            promotion: 'Learn more in the link'
        },
        linkedin: {
            announcement: 'Share your observations on this development',
            story: 'Have you experienced similar situations? Share your perspective',
            opinion: 'Where do you stand on this topic? Let us discuss',
            promotion: 'If this resonates, let us connect to explore further'
        }
    };
    
    const cta = ctaMap[platform]?.[intent] || 'Engage with this content';
    
    // Generate hashtags
    const topicMap = {
        relationship: ['Relationships', 'Connection', 'Community'],
        career: ['CareerGrowth', 'ProfessionalDevelopment', 'Leadership', 'Business'],
        'life update': ['LifeUpdate', 'PersonalGrowth', 'Journey', 'Milestone'],
        knowledge: ['Learning', 'Insights', 'Education', 'Knowledge']
    };
    
    const intentMap = {
        announcement: ['Announcement', 'NewBeginnings'],
        story: ['Story', 'Experience', 'Journey'],
        opinion: ['Perspective', 'Thoughts', 'Discussion'],
        promotion: ['New', 'Opportunity', 'Innovation']
    };
    
    const topic = 'career'; // Simplified for demo
    const baseTags = topicMap[topic] || ['Life', 'Growth', 'Insights'];
    const intentTags = intentMap[intent] || [];
    const hashtags = [...baseTags, ...intentTags].slice(0, 5).map(tag => `#${tag}`).join(' ');
    
    // Determine template style
    const templateStyle = platform === 'linkedin' ? 'professional-neutral' : 'clean-minimal';
    
    return {
        headline,
        subheading,
        body,
        cta,
        hashtags,
        templateStyle
    };
}

// Main generate function
async function handleGenerate() {
    const rawText = contentInput.value.trim();
    const platform = platformSelect.value;
    
    // Validation
    if (!rawText) {
        showStatus('Please paste some content first', 'error');
        return;
    }
    
    // Disable button and show loading
    generateBtn.disabled = true;
    generateBtn.textContent = 'Generating...';
    hideStatus();
    
    try {
        // Generate template data
        const templateData = await generateTemplateData(rawText, platform, selectedTone);
        
        // Apply to Adobe Express canvas via document.js
        await applyTemplateToCanvas(templateData);
        
        showStatus('Template generated successfully! Edit elements on the canvas.', 'success');
        
    } catch (error) {
        console.error('Error generating template:', error);
        showStatus('Failed to generate template. Please try again.', 'error');
    } finally {
        generateBtn.disabled = false;
        generateBtn.textContent = 'Generate Template';
    }
}

// Event listeners
generateBtn.addEventListener('click', handleGenerate);

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    console.log('PostCraft AI Add-on initialized');
});
