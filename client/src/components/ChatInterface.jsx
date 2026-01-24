import React, { useState, useRef, useEffect } from 'react';

const ChatInterface = () => {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'ai', type: 'text', content: 'Hello! I am your AI Tutor. Ask me anything about Math, Science, or General Knowledge.' }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages]);

    const sendMessage = async () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), sender: 'user', type: 'text', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setLoading(true);

        try {
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api/chat';
            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: input, subject: 'General', difficulty: 'Medium' }),
            });

            const data = await response.json();

            const aiMsg = {
                id: Date.now() + 1,
                sender: 'ai',
                type: 'text',
                content: data.text
            };

            setMessages(prev => [...prev, aiMsg]);

            // Handle multimodal mock
            if (data.visuals) {
                // Future: Add visual message type
            }

        } catch (error) {
            console.error('Error:', error);
            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', type: 'error', content: 'Sorry, I encountered an error connecting to the brain.' }]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') sendMessage();
    };

    return (
        <div className="glass-panel" style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            margin: '0',
            borderRadius: '0', /* Reset for full fit */
            background: 'transparent',
            boxShadow: 'none',
            border: 'none'
        }}>
            {/* Chat Area */}
            <div style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        style={{
                            display: 'flex',
                            justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                            marginBottom: '1.5rem'
                        }}
                    >
                        <div style={{
                            maxWidth: '70%',
                            padding: '1rem 1.5rem',
                            borderRadius: '1rem',
                            background: msg.sender === 'user' ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                            color: 'var(--text-primary)',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                            border: msg.sender === 'ai' ? '1px solid rgba(255,255,255,0.05)' : 'none',
                            whiteSpace: 'pre-line'
                        }}>
                            {msg.type === 'error' ? <span style={{ color: 'var(--error)' }}>{msg.content}</span> : msg.content}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div style={{ padding: '1rem', color: 'var(--text-secondary)' }}>AI is thinking...</div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div style={{ padding: '1.5rem', background: 'rgba(15, 23, 42, 0.8)', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <input
                        type="text"
                        placeholder="Ask a question..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        style={{
                            flex: 1,
                            background: 'var(--bg-secondary)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            padding: '1rem',
                            borderRadius: 'var(--radius-md)',
                            color: 'white',
                            outline: 'none'
                        }}
                    />
                    <button className="btn-primary" onClick={sendMessage}>Send</button>
                </div>
            </div>
        </div>
    );
};

export default ChatInterface;
