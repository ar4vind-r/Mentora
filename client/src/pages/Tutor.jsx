import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { Send, Volume2, StopCircle, Image as ImageIcon } from 'lucide-react';
import { generateContent } from '../lib/gemini';
import { speak, stopSpeaking } from '../lib/tts';
import Mermaid from '../components/Mermaid';
import VideoCard from '../components/VideoCard';

export default function Tutor() {
    const location = useLocation();

    // Initialize state properly based on navigation state
    const [messages, setMessages] = useState(() => {
        if (location.state && location.state.loadChat) {
            return location.state.loadChat;
        }
        return [
            { role: 'model', parts: [{ text: "Hello! I'm Mentora, your AI Personal Tutor. What would you like to learn today? I can help with Math, Science, Coding, and more." }] }
        ];
    });

    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, loading]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const currentInput = input;
        setInput('');

        const userMsg = { role: 'user', parts: [{ text: currentInput }] };

        // We need to keep track of history. 
        // Note: 'messages' here is the state from BEFORE this update, which is exactly what we want for history.
        const historyForApi = messages.map(m => ({
            role: m.role,
            parts: m.parts
        }));

        // Fix: Remove initial model greeting for API history if present
        if (historyForApi.length > 0 && historyForApi[0].role === 'model') {
            historyForApi.shift();
        }

        setMessages(prev => [...prev, userMsg]);
        setLoading(true);

        try {
            const responseText = await generateContent(historyForApi, currentInput);
            const modelMsg = { role: 'model', parts: [{ text: responseText }] };
            setMessages(prev => [...prev, modelMsg]);

            // Save to LocalStorage History
            try {
                const newHistoryItem = {
                    id: Date.now(),
                    date: new Date().toISOString(),
                    question: currentInput,
                    answer: responseText
                };
                const existingHistory = JSON.parse(localStorage.getItem('tutor_history') || '[]');
                localStorage.setItem('tutor_history', JSON.stringify([newHistoryItem, ...existingHistory]));
            } catch (e) {
                console.warn("Failed to save history", e);
            }
        } catch (err) {
            console.error(err);
            const errorMsg = { role: 'model', parts: [{ text: "Sorry, something went wrong. Please try again." }] };
            setMessages(prev => [...prev, errorMsg]);
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleSpeak = (text) => {
        stopSpeaking();
        speak(text);
    };

    // Helper to extract [VIDEO: query] tags and split content
    const parseContent = (text) => {
        const videoRegex = /\[VIDEO:\s*(.*?)\]/g;
        const parts = [];
        let lastIndex = 0;
        let match;

        while ((match = videoRegex.exec(text)) !== null) {
            // Add text before the match
            if (match.index > lastIndex) {
                parts.push({ type: 'text', content: text.substring(lastIndex, match.index) });
            }
            // Add video component
            parts.push({ type: 'video', query: match[1] });
            lastIndex = videoRegex.lastIndex;
        }

        // Add remaining text
        if (lastIndex < text.length) {
            parts.push({ type: 'text', content: text.substring(lastIndex) });
        }

        return parts;
    };

    return (
        <div className="chat-layout animate-fade-in">
            <div className="chat-header glass-panel" style={{ borderRadius: 0, borderTop: 0, borderLeft: 0, borderRight: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div className="avatar ai">M</div>
                    <div>
                        <div style={{ fontWeight: 600 }}>Mentora AI</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Always here to help</div>
                    </div>
                </div>
            </div>

            <div className="chat-messages">
                {messages.map((msg, idx) => (
                    <div key={idx} className={`message ${msg.role}`}>
                        <div className={`avatar ${msg.role}`}>
                            {msg.role === 'model' ? 'M' : 'You'}
                        </div>
                        <div className="message-content">
                            <div className="message-name">{msg.role === 'model' ? 'Mentora' : 'You'}</div>

                            {parseContent(msg.parts[0].text).map((part, pIdx) => (
                                <React.Fragment key={pIdx}>
                                    {part.type === 'text' && (
                                        <ReactMarkdown
                                            components={{
                                                code({ node, inline, className, children, ...props }) {
                                                    const match = /language-(\w+)/.exec(className || '');
                                                    const isMermaid = match && match[1] === 'mermaid';

                                                    if (isMermaid) {
                                                        return <Mermaid chart={String(children).replace(/\n$/, '')} />;
                                                    }

                                                    return (
                                                        <code className={className} style={{ background: 'rgba(0,0,0,0.3)', padding: '2px 4px', borderRadius: '4px' }} {...props}>
                                                            {children}
                                                        </code>
                                                    )
                                                }
                                            }}
                                        >
                                            {part.content}
                                        </ReactMarkdown>
                                    )}
                                    {part.type === 'video' && <VideoCard query={part.query} />}
                                </React.Fragment>
                            ))}


                            {msg.role === 'model' && (
                                <div style={{ marginTop: '10px', display: 'flex', gap: '10px' }}>
                                    <button onClick={() => handleSpeak(msg.parts[0].text)} className="btn btn-ghost" style={{ padding: '6px 10px', fontSize: '0.8rem', height: 'auto' }}>
                                        <Volume2 size={14} /> Listen
                                    </button>
                                    <button onClick={stopSpeaking} className="btn btn-ghost" style={{ padding: '6px 10px', fontSize: '0.8rem', height: 'auto' }}>
                                        <StopCircle size={14} /> Stop
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="message model">
                        <div className="avatar ai">AI</div>
                        <div className="message-content">
                            <span className="animate-pulse">Thinking...</span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-area">
                <div className="input-wrapper">
                    <button className="btn btn-ghost" style={{ padding: '10px' }} title="Upload Image (Demo - Not connected in prototype)">
                        <ImageIcon size={20} />
                    </button>

                    <textarea
                        className="chat-input"
                        placeholder="Ask anything... (e.g., 'Explain Quantum Physics')"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />

                    <button
                        className="btn btn-primary"
                        style={{ height: '56px', borderRadius: '16px', padding: '0 24px' }}
                        onClick={handleSend}
                        disabled={loading}
                    >
                        {loading ? <span className="spinner">...</span> : <Send size={20} />}
                    </button>
                </div>
                <div style={{ textAlign: 'center', marginTop: '10px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    AI can make mistakes. Check important info.
                </div>
            </div>
        </div>
    );
}
