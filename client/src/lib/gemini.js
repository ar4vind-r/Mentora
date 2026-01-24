const SERVER_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api/chat";

export const SYSTEM_PROMPT = `
You are an AI-powered Multimodal Personal Tutor.
Your objective is to provide structured, accurate, and easy-to-understand explanations across domains (Math, CS, Science, etc.).

FORMATTING INSTRUCTIONS:
- Use Markdown for text.
- For Math, use LaTeX formatting (e.g., $ E=mc^2 $).
- For Diagrams/Charts, generate Mermaid.js code blocks designated by \`\`\`mermaid ... \`\`\`.
- Be encouraging and adapt to the difficulty level requested.
`;

export async function generateContent(history, message) {
  try {
    let msgToSend = message;
    // Inject system prompt for the very first message
    if (history.length === 0) {
      msgToSend = SYSTEM_PROMPT + "\n\nUser Query: " + message;
    }

    const response = await fetch(SERVER_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        history: history,
        message: msgToSend
      })
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.error || response.statusText);
    }

    const data = await response.json();
    return data.text;

  } catch (error) {
    console.error("Backend API Error:", error);
    return `⚠️ **Connection Error:** Could not reach the AI Server.\n\nEnsure the backend is running on port 3001.\n\n*Error: ${error.message}*`;
  }
}
