// DOM Elements
const toneOptions = document.querySelectorAll('.tone-option');
const platformSelect = document.getElementById('platform-select');
const generateBtn = document.getElementById('generate-btn');
const contentInput = document.getElementById('content-input');

// State
let selectedTone = 'casual';

// Initialize tone selector
toneOptions.forEach(option => {
    option.addEventListener('click', () => {
        toneOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
        selectedTone = option.dataset.tone;
    });
});

// Platform selector
platformSelect.addEventListener('change', (e) => {
    // Platform selection handled in generate function
});

// Text Analysis Functions
const analyzeText = (content) => {
    const lowerContent = content.toLowerCase();
    const words = lowerContent.split(/\s+/);
    const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
    
    // Detect Intent
    const intent = detectIntent(lowerContent, words);
    
    // Detect Emotional Vibe
    const vibe = detectVibe(lowerContent, words);
    
    // Detect Topic
    const topic = detectTopic(lowerContent, words);
    
    // Extract key concepts
    const keyConcepts = extractKeyConcepts(words, sentences);
    
    return { intent, vibe, topic, keyConcepts, sentences, wordCount: words.length };
};

const detectIntent = (text, words) => {
    const announcementKeywords = ['announce', 'excited', 'proud', 'thrilled', 'launch', 'release', 'new', 'starting', 'beginning', 'today', 'finally'];
    const storyKeywords = ['happened', 'experience', 'journey', 'story', 'remember', 'when', 'once', 'learned', 'realized', 'discovered'];
    const opinionKeywords = ['think', 'believe', 'opinion', 'view', 'perspective', 'should', 'must', 'need', 'important', 'crucial', 'matter'];
    const promotionKeywords = ['check out', 'available', 'offer', 'sale', 'discount', 'deal', 'buy', 'purchase', 'get', 'try', 'download', 'sign up'];
    
    const announcementScore = announcementKeywords.filter(kw => text.includes(kw)).length;
    const storyScore = storyKeywords.filter(kw => text.includes(kw)).length;
    const opinionScore = opinionKeywords.filter(kw => text.includes(kw)).length;
    const promotionScore = promotionKeywords.filter(kw => text.includes(kw)).length;
    
    const scores = { announcement: announcementScore, story: storyScore, opinion: opinionScore, promotion: promotionScore };
    return Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
};

const detectVibe = (text, words) => {
    const softKeywords = ['gentle', 'quiet', 'peaceful', 'calm', 'warm', 'kind', 'caring', 'thoughtful', 'grateful', 'appreciate'];
    const playfulKeywords = ['fun', 'awesome', 'amazing', 'cool', 'wow', 'yay', 'haha', 'lol', 'excited', 'happy', 'joy', 'smile', 'laugh'];
    const boldKeywords = ['powerful', 'strong', 'bold', 'brave', 'courage', 'challenge', 'breakthrough', 'revolutionary', 'game-changer', 'transform'];
    const seriousKeywords = ['critical', 'important', 'serious', 'urgent', 'essential', 'vital', 'crucial', 'significant', 'matter', 'concern'];
    
    const softScore = softKeywords.filter(kw => text.includes(kw)).length;
    const playfulScore = playfulKeywords.filter(kw => text.includes(kw)).length;
    const boldScore = boldKeywords.filter(kw => text.includes(kw)).length;
    const seriousScore = seriousKeywords.filter(kw => text.includes(kw)).length;
    
    const scores = { soft: softScore, playful: playfulScore, bold: boldScore, serious: seriousScore };
    const maxScore = Math.max(...Object.values(scores));
    if (maxScore === 0) return 'serious';
    return Object.keys(scores).find(key => scores[key] === maxScore);
};

const detectTopic = (text, words) => {
    const relationshipKeywords = ['friend', 'family', 'love', 'relationship', 'partner', 'together', 'connection', 'bond', 'close', 'dear'];
    const careerKeywords = ['work', 'job', 'career', 'professional', 'business', 'company', 'team', 'colleague', 'project', 'client', 'meeting', 'office'];
    const lifeUpdateKeywords = ['moved', 'travel', 'trip', 'vacation', 'new home', 'graduated', 'birthday', 'celebration', 'milestone', 'achievement'];
    const knowledgeKeywords = ['learn', 'study', 'research', 'discover', 'understand', 'insight', 'lesson', 'tip', 'advice', 'guide', 'tutorial', 'how'];
    
    const relationshipScore = relationshipKeywords.filter(kw => text.includes(kw)).length;
    const careerScore = careerKeywords.filter(kw => text.includes(kw)).length;
    const lifeUpdateScore = lifeUpdateKeywords.filter(kw => text.includes(kw)).length;
    const knowledgeScore = knowledgeKeywords.filter(kw => text.includes(kw)).length;
    
    const scores = { relationship: relationshipScore, career: careerScore, 'life update': lifeUpdateScore, knowledge: knowledgeScore };
    const maxScore = Math.max(...Object.values(scores));
    if (maxScore === 0) return 'knowledge';
    return Object.keys(scores).find(key => scores[key] === maxScore);
};

const extractKeyConcepts = (words, sentences) => {
    const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'should', 'could', 'may', 'might', 'must', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them']);
    
    const wordFreq = {};
    words.forEach(word => {
        const cleanWord = word.replace(/[^\w]/g, '').toLowerCase();
        if (cleanWord.length > 3 && !stopWords.has(cleanWord)) {
            wordFreq[cleanWord] = (wordFreq[cleanWord] || 0) + 1;
        }
    });
    
    const sortedWords = Object.entries(wordFreq)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([word]) => word);
    
    return sortedWords;
};

// Main reframing function - returns structured JSON
const reframePost = (text, platform, analysis) => {
    const { intent, vibe, topic, keyConcepts } = analysis;
    const mainConcept = keyConcepts[0] || 'this';
    const conceptPhrase = keyConcepts.slice(0, 2).join(' and ') || 'these insights';
    
    switch (platform) {
        case 'instagram':
            return reframeForInstagram(text, intent, vibe, topic, keyConcepts, conceptPhrase);
        case 'linkedin':
            return reframeForLinkedIn(text, intent, vibe, topic, keyConcepts, conceptPhrase);
        case 'twitter':
            return reframeForTwitter(text, intent, vibe, topic, keyConcepts, conceptPhrase);
        case 'youtube':
            return reframeForYouTube(text, intent, vibe, topic, keyConcepts, conceptPhrase);
        default:
            return reframeForLinkedIn(text, intent, vibe, topic, keyConcepts, conceptPhrase);
    }
};

const generateHook = (intent, vibe, topic) => {
    const hooks = {
        announcement: {
            soft: ['Grateful to share', 'Happy to announce', 'Excited to let you know'],
            playful: ['Big news!', 'Guess what?', 'You won\'t believe this!'],
            bold: ['Breaking news', 'Major announcement', 'This changes everything'],
            serious: ['Important update', 'I need to share', 'This matters']
        },
        story: {
            soft: ['A moment I want to share', 'Something beautiful happened', 'A story worth telling'],
            playful: ['You\'ve got to hear this', 'This is wild', 'Wait until you hear'],
            bold: ['This changed my perspective', 'A breakthrough moment', 'The turning point'],
            serious: ['A lesson learned', 'An experience that shaped me', 'What I discovered']
        },
        opinion: {
            soft: ['I\'ve been reflecting on', 'Something I\'ve been thinking about', 'A perspective worth considering'],
            playful: ['Hot take incoming', 'Unpopular opinion', 'Let\'s talk about this'],
            bold: ['This needs to be said', 'Time for a reality check', 'Let\'s address this'],
            serious: ['Critical insight', 'This deserves attention', 'An important perspective']
        },
        promotion: {
            soft: ['I\'m excited to introduce', 'Something special is here', 'A new opportunity'],
            playful: ['You\'re going to love this', 'This is amazing', 'Check this out!'],
            bold: ['Game-changer alert', 'This will transform', 'Revolutionary update'],
            serious: ['Essential tool', 'This solves a real problem', 'A must-have solution']
        }
    };
    
    const hookList = hooks[intent]?.[vibe] || hooks[intent]?.serious || ['Here\'s something'];
    return hookList[Math.floor(Math.random() * hookList.length)];
};

const generateBody = (intent, vibe, topic, keyConcepts) => {
    const topicFrames = {
        relationship: {
            announcement: 'a meaningful connection that\'s bringing new energy into my life',
            story: 'how relationships shape our journey and the moments that truly matter',
            opinion: 'why authentic connections are the foundation of everything meaningful',
            promotion: 'a platform that helps build stronger, more genuine relationships'
        },
        career: {
            announcement: 'an exciting professional milestone that represents growth and new opportunities',
            story: 'the path that led to this moment and the lessons learned along the way',
            opinion: 'what truly drives professional success beyond the surface-level metrics',
            promotion: 'a solution that transforms how we approach professional development'
        },
        'life update': {
            announcement: 'a significant life change that\'s opening new chapters',
            story: 'the journey to this point and what it\'s teaching me about resilience',
            opinion: 'why embracing change is essential for personal growth',
            promotion: 'an opportunity to create the life updates you\'ve been envisioning'
        },
        knowledge: {
            announcement: 'insights that are reshaping how I understand this subject',
            story: 'the discovery process and what it revealed about deeper understanding',
            opinion: 'why this knowledge matters and how it applies to real-world challenges',
            promotion: 'a resource that makes complex knowledge accessible and actionable'
        }
    };
    
    const frame = topicFrames[topic]?.[intent] || 'something meaningful worth exploring';
    const conceptPhrase = keyConcepts.slice(0, 2).join(' and ');
    
    return `It's about ${frame}. The core of this revolves around ${conceptPhrase}—elements that create real impact and meaningful change.`;
};

const generateCTA = (intent, vibe, platform) => {
    const ctas = {
        linkedin: {
            announcement: 'What are your thoughts on this? I\'d love to hear your perspective.',
            story: 'Have you experienced something similar? Share your story in the comments.',
            opinion: 'Where do you stand on this? Let\'s have a thoughtful discussion.',
            promotion: 'Interested in learning more? Let\'s connect and explore this together.'
        },
        instagram: {
            announcement: 'Drop a comment and let me know what you think! 👇',
            story: 'Tag someone who needs to hear this! 💫',
            opinion: 'What\'s your take? Share below! 💬',
            promotion: 'Swipe up or check the link in bio! 🔗'
        },
        twitter: {
            announcement: 'What do you think?',
            story: 'RT if this resonates!',
            opinion: 'Your thoughts?',
            promotion: 'Check it out!'
        },
        youtube: {
            announcement: 'What questions do you have? Drop them below and I\'ll address them!',
            story: 'Have you had a similar experience? Share your story in the comments!',
            opinion: 'Where do you stand on this? Let\'s discuss in the comments!',
            promotion: 'Want to learn more? Subscribe and hit the notification bell!'
        }
    };
    
    return ctas[platform]?.[intent] || 'What are your thoughts?';
};

const generateHashtags = (topic, intent, vibe) => {
    const hashtagMap = {
        relationship: ['#Relationships', '#Connection', '#Community', '#Together'],
        career: ['#CareerGrowth', '#ProfessionalDevelopment', '#Leadership', '#Business'],
        'life update': ['#LifeUpdate', '#PersonalGrowth', '#Journey', '#Milestone'],
        knowledge: ['#Learning', '#Insights', '#Education', '#Knowledge']
    };
    
    const baseTags = hashtagMap[topic] || ['#Life', '#Growth', '#Insights'];
    
    const intentTags = {
        announcement: ['#Announcement', '#NewBeginnings'],
        story: ['#Story', '#Experience', '#Journey'],
        opinion: ['#Perspective', '#Thoughts', '#Discussion'],
        promotion: ['#New', '#Opportunity', '#Innovation']
    };
    
    const vibeTags = {
        soft: ['#Mindfulness', '#Gratitude'],
        playful: ['#Fun', '#Energy', '#Vibes'],
        bold: ['#Bold', '#Courage', '#Transformation'],
        serious: ['#Important', '#Critical', '#Essential']
    };
    
    return [...baseTags, ...(intentTags[intent] || []), ...(vibeTags[vibe] || [])].slice(0, 5).join(' ');
};

// Generate structured JSON data
const reframeForInstagram = (text, intent, vibe, topic, keyConcepts, conceptPhrase) => {
    const mainConcept = keyConcepts[0] || 'update';
    
    const headlines = {
        announcement: `New: ${mainConcept.charAt(0).toUpperCase() + mainConcept.slice(1)}`,
        story: `A Moment: ${mainConcept.charAt(0).toUpperCase() + mainConcept.slice(1)}`,
        opinion: `Perspective: ${mainConcept.charAt(0).toUpperCase() + mainConcept.slice(1)}`,
        promotion: `Introducing: ${mainConcept.charAt(0).toUpperCase() + mainConcept.slice(1)}`
    };
    
    const subheadings = {
        announcement: `Updates on ${conceptPhrase}`,
        story: `Reflecting on ${conceptPhrase}`,
        opinion: `Thoughts on ${conceptPhrase}`,
        promotion: `Explore ${conceptPhrase}`
    };
    
    const bodyTexts = {
        announcement: `We're sharing updates about ${conceptPhrase}. This development represents progress in our approach.`,
        story: `This experience with ${conceptPhrase} provided valuable insights. The key takeaway is the importance of focused execution.`,
        opinion: `${conceptPhrase} requires more attention. The principles involved are relevant for current challenges.`,
        promotion: `This opportunity around ${conceptPhrase} addresses real needs. The potential impact is significant.`
    };
    
    const ctas = {
        announcement: 'Share your thoughts in the comments',
        story: 'Tag someone who would benefit',
        opinion: 'Share your perspective below',
        promotion: 'Learn more in the link'
    };
    
    const hashtagList = generateHashtags(topic, intent, vibe).split(' ').filter(tag => tag.startsWith('#'));
    
    return JSON.stringify({
        headline: headlines[intent] || `Update: ${mainConcept.charAt(0).toUpperCase() + mainConcept.slice(1)}`,
        subheading: subheadings[intent] || `About ${conceptPhrase}`,
        bodyText: bodyTexts[intent] || `Content about ${conceptPhrase} and its implications.`,
        cta: ctas[intent] || 'Engage with this content',
        hashtagList: hashtagList,
        templateStyle: vibe === 'bold' ? 'high-contrast' : vibe === 'soft' ? 'warm-gradient' : 'clean-minimal',
        recommendedPlatformSize: '1080x1080'
    }, null, 2);
};

const reframeForLinkedIn = (text, intent, vibe, topic, keyConcepts, conceptPhrase) => {
    const mainConcept = keyConcepts[0] || 'insights';
    const capitalizedConcept = mainConcept.charAt(0).toUpperCase() + mainConcept.slice(1);
    
    const headlines = {
        announcement: `${capitalizedConcept}: Key Update`,
        story: `Reflection: ${capitalizedConcept}`,
        opinion: `Perspective: ${capitalizedConcept}`,
        promotion: `Opportunity: ${capitalizedConcept}`
    };
    
    const subheadings = {
        announcement: `Updates regarding ${conceptPhrase}`,
        story: `Lessons from ${conceptPhrase}`,
        opinion: `Analysis of ${conceptPhrase}`,
        promotion: `Exploring ${conceptPhrase}`
    };
    
    const bodyTexts = {
        announcement: `This represents a significant development in ${conceptPhrase}. The implications extend beyond immediate context and require careful consideration.`,
        story: `This experience highlighted the importance of ${conceptPhrase}. It demonstrated that meaningful progress comes from reflection and strategic action.`,
        opinion: `After analysis, ${conceptPhrase} deserves increased attention. The underlying principles are relevant for current industry challenges.`,
        promotion: `This opportunity addresses needs around ${conceptPhrase}. The potential impact is substantial for organizations willing to engage.`
    };
    
    const ctas = {
        announcement: 'Share your observations on this development',
        story: 'Have you experienced similar situations? Share your perspective',
        opinion: 'Where do you stand on this topic? Let\'s discuss',
        promotion: 'If this resonates, let\'s connect to explore further'
    };
    
    const hashtagList = generateHashtags(topic, intent, vibe).split(' ').filter(tag => tag.startsWith('#'));
    
    return JSON.stringify({
        headline: headlines[intent] || `${capitalizedConcept}: Update`,
        subheading: subheadings[intent] || `Regarding ${conceptPhrase}`,
        bodyText: bodyTexts[intent] || `Content about ${conceptPhrase} and its implications.`,
        cta: ctas[intent] || 'Share your thoughts on this topic',
        hashtagList: hashtagList,
        templateStyle: 'professional-neutral',
        recommendedPlatformSize: '1200x627'
    }, null, 2);
};

const reframeForTwitter = (text, intent, vibe, topic, keyConcepts, conceptPhrase) => {
    const mainConcept = keyConcepts[0] || 'update';
    
    const headlines = {
        announcement: `${mainConcept.charAt(0).toUpperCase() + mainConcept.slice(1)} Update`,
        story: `Reflection: ${mainConcept.charAt(0).toUpperCase() + mainConcept.slice(1)}`,
        opinion: `Thought: ${mainConcept.charAt(0).toUpperCase() + mainConcept.slice(1)}`,
        promotion: `New: ${mainConcept.charAt(0).toUpperCase() + mainConcept.slice(1)}`
    };
    
    const subheadings = {
        announcement: `Update on ${conceptPhrase}`,
        story: `About ${conceptPhrase}`,
        opinion: `On ${conceptPhrase}`,
        promotion: `Explore ${conceptPhrase}`
    };
    
    const bodyTexts = {
        announcement: `${conceptPhrase} represents significant progress. Key implications require attention.`,
        story: `Experience with ${conceptPhrase} provided valuable insights. Focus on execution matters.`,
        opinion: `${conceptPhrase} needs more discussion. Principles are relevant now.`,
        promotion: `Opportunity around ${conceptPhrase} addresses real needs. Impact potential is high.`
    };
    
    const ctas = {
        announcement: 'Share your thoughts',
        story: 'RT if this resonates',
        opinion: 'What do you think?',
        promotion: 'Learn more'
    };
    
    const hashtagList = generateHashtags(topic, intent, vibe).split(' ').filter(tag => tag.startsWith('#'));
    
    return JSON.stringify({
        headline: headlines[intent] || `${mainConcept.charAt(0).toUpperCase() + mainConcept.slice(1)} Update`,
        subheading: subheadings[intent] || `About ${conceptPhrase}`,
        bodyText: bodyTexts[intent] || `Content about ${conceptPhrase}.`,
        cta: ctas[intent] || 'Share your thoughts',
        hashtagList: hashtagList,
        templateStyle: 'compact-minimal',
        recommendedPlatformSize: '1200x675'
    }, null, 2);
};

const reframeForYouTube = (text, intent, vibe, topic, keyConcepts, conceptPhrase) => {
    const mainConcept = keyConcepts[0] || 'content';
    const capitalizedConcept = mainConcept.charAt(0).toUpperCase() + mainConcept.slice(1);
    
    const headlines = {
        announcement: `${capitalizedConcept}: What You Need to Know`,
        story: `The Story Behind ${capitalizedConcept}`,
        opinion: `My Take on ${capitalizedConcept}`,
        promotion: `Introducing ${capitalizedConcept}`
    };
    
    const subheadings = {
        announcement: `Understanding the latest developments in ${conceptPhrase}`,
        story: `Lessons learned from working with ${conceptPhrase}`,
        opinion: `Why ${conceptPhrase} matters more than you think`,
        promotion: `How ${conceptPhrase} can transform your approach`
    };
    
    const bodyTexts = {
        announcement: `We're covering the latest updates on ${conceptPhrase}. This development has implications for how we approach related challenges. Key points include strategic planning and execution.`,
        story: `This experience with ${conceptPhrase} taught valuable lessons. The journey involved careful planning and execution. The key takeaway is the importance of focused effort.`,
        opinion: `${conceptPhrase} deserves more attention in current discussions. The principles involved are relevant for addressing today's challenges. Understanding these concepts is essential.`,
        promotion: `This opportunity around ${conceptPhrase} addresses real needs. The potential impact is significant for those willing to engage. We'll explore the key benefits and applications.`
    };
    
    const ctas = {
        announcement: 'Share your questions in the comments below',
        story: 'Have you had similar experiences? Share your story',
        opinion: 'Where do you stand on this? Let us discuss in the comments',
        promotion: 'Want to learn more? Subscribe for additional content'
    };
    
    const hashtagList = generateHashtags(topic, intent, vibe).split(' ').filter(tag => tag.startsWith('#'));
    
    return JSON.stringify({
        headline: headlines[intent] || `${capitalizedConcept}: Content Update`,
        subheading: subheadings[intent] || `Exploring ${conceptPhrase}`,
        bodyText: bodyTexts[intent] || `Content about ${conceptPhrase} and its implications.`,
        cta: ctas[intent] || 'Share your thoughts in the comments',
        hashtagList: hashtagList,
        templateStyle: 'conversational-large',
        recommendedPlatformSize: '1280x720'
    }, null, 2);
};

// Content transformation
const transformContent = (content, platform, tone) => {
    const analysis = analyzeText(content);
    return reframePost(content, platform, analysis);
};


// Generate design data for Adobe Express
const generatePost = async () => {
    // Read fresh input value on every click
    const content = contentInput.value.trim();
    const platform = platformSelect.value;

    if (!content) {
        alert('Please paste some content first!');
        return;
    }

    // Show loading state
    generateBtn.disabled = true;
    generateBtn.textContent = 'Creating Design...';

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Re-read content fresh right before analysis (ensure latest value)
    const freshContent = contentInput.value.trim();

    // Analyze and transform content
    const analysis = analyzeText(freshContent);
    const designData = reframePost(freshContent, platform, analysis);

    // Parse JSON data
    try {
        const data = JSON.parse(designData);
        console.log('Design data prepared for Adobe Express:', data);
        
        // In a real Adobe Express add-on, this data would be passed to the canvas
        // For now, we'll log it and show success message
        alert('Design data prepared! Check console for JSON output.\n\nThis data is ready to be injected into Adobe Express canvas.');
    } catch (e) {
        console.error('Error parsing design data:', e);
        alert('Error generating design data. Please try again.');
    }

    // Reset button
    generateBtn.disabled = false;
    generateBtn.textContent = 'Create Editable Design';
};

// Event listeners
generateBtn.addEventListener('click', generatePost);
