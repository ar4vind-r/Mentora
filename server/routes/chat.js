const express = require('express');
const router = express.Router();
const Groq = require('groq-sdk');

// Initialize Groq API
// The library automatically looks for GROQ_API_KEY in process.env, 
// but passing it explicitly is also fine.
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const SYSTEM_PROMPT = `
You are Mentora, an AI-powered Multimodal Personal Tutor.
Your objective is to provide structured, accurate, and easy-to-understand explanations across domains (Math, CS, Science, etc.).

FORMATTING INSTRUCTIONS:
- Use Markdown for text.
- For Math, use LaTeX formatting (e.g., $ E=mc^2 $).
- For Videos: If the user asks for a video or visual explanation, output a video search tag: \`[VIDEO: detailed search query]\`.
- Example: \`[VIDEO: biology photosynthesis process animation]\`
- Be encouraging and adapt to the difficulty level requested.
`;

router.post('/', async (req, res) => {
    const { history, message } = req.body;

    if (!process.env.GROQ_API_KEY) {
        return res.json({
            text: "⚠️ **Server Configuration Error**\n\nMissing `GROQ_API_KEY`. Please add your Groq API Key to the server `.env` file."
        });
    }

    try {
        // Prepare messages for Groq (OpenAI-compatible format)
        // history comes in as [{ role: 'user'|'model', parts: [{ text: '...' }] }] from client (Gemini format)
        // Groq expects: [{ role: 'user'|'assistant', content: '...' }]

        const groqMessages = [
            { role: "system", content: SYSTEM_PROMPT }
        ];

        // Convert Gemini-style history to Groq-style
        if (Array.isArray(history)) {
            history.forEach(msg => {
                const role = msg.role === 'model' ? 'assistant' : 'user';
                const content = msg.parts && msg.parts[0] ? msg.parts[0].text : "";
                if (content) {
                    groqMessages.push({ role, content });
                }
            });
        }

        // Add the current message
        groqMessages.push({ role: "user", content: message });

        const completion = await groq.chat.completions.create({
            messages: groqMessages,
            model: "llama-3.3-70b-versatile",
            temperature: 0.7,
            max_tokens: 2048,
        });

        const responseText = completion.choices[0]?.message?.content || "No response generated.";

        res.json({ text: responseText });

    } catch (error) {
        console.error("Groq API Error:", error);

        let errorMessage = "⚠️ **AI Error:** Could not generate a response.";
        if (error.status === 401) errorMessage += " (Invalid API Key)";
        else if (error.status === 429) errorMessage += " (Rate Limit Exceeded)";
        else errorMessage += ` ${error.message}`;

        res.json({ text: errorMessage });
    }
});

module.exports = router;
