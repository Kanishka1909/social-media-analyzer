function analyzeText(text) {
    const words = text.split(/\s+/).filter(Boolean);

    return {
        wordCount: words.length,
        hashtags: (text.match(/#/g) || []).length,
        mentions: (text.match(/@/g) || []).length,
        emoji: (text.match(/\p{Emoji}/gu) || []).length,
        suggestions: [
            "Use a clear hook in the first sentence.",
            "Add 1–3 relevant hashtags.",
            "Mention relevant accounts.",
            "Use emojis to boost engagement.",
            "Add a short call-to-action (CTA)."
        ],
        score: 60
    };
}

module.exports = { analyzeText };
