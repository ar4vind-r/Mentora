import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Trash2, MessageSquare } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function Library() {
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const stored = localStorage.getItem('tutor_history');
        if (stored) {
            try {
                setHistory(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse history", e);
            }
        }
    }, []);

    const navigate = useNavigate();

    const handleContinue = (item) => {
        // Construct standard message format
        const initialMessages = [
            { role: 'user', parts: [{ text: item.question }] },
            { role: 'model', parts: [{ text: item.answer }] }
        ];
        navigate('/tutor', { state: { loadChat: initialMessages } });
    };

    const clearHistory = () => {
        if (window.confirm("Are you sure you want to clear your learning history?")) {
            localStorage.removeItem('tutor_history');
            setHistory([]);
        }
    };

    return (
        <div className="dashboard-container animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h1>Library & History</h1>
                {history.length > 0 && (
                    <button onClick={clearHistory} className="btn btn-ghost" style={{ color: '#ef4444' }}>
                        <Trash2 size={18} /> Clear History
                    </button>
                )}
            </div>
            <p className="text-muted" style={{ marginTop: '0.5rem', color: 'var(--text-muted)' }}>
                Your past questions and AI explanations. Click "Continue" to ask follow-up questions.
            </p>

            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {history.length === 0 ? (
                    <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                        <MessageSquare size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                        <p>No history yet. Start a chat with the Tutor to generate content!</p>
                    </div>
                ) : (
                    history.map(item => (
                        <div key={item.id} className="glass-panel" style={{ padding: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                <h3 style={{ fontSize: '1.1rem', color: 'var(--primary)' }}>Q: {item.question}</h3>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                        <Clock size={14} />
                                        {new Date(item.date).toLocaleDateString()} {new Date(item.date).toLocaleTimeString()}
                                    </div>
                                    <button
                                        onClick={() => handleContinue(item)}
                                        className="btn btn-primary"
                                        style={{ padding: '6px 12px', fontSize: '0.85rem', borderRadius: '8px' }}
                                    >
                                        <MessageSquare size={14} /> Continue Chat
                                    </button>
                                </div>
                            </div>
                            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', fontSize: '0.95rem', lineHeight: '1.6' }}>
                                <ReactMarkdown
                                    components={{
                                        code({ node, inline, className, children, ...props }) {
                                            return (
                                                <code className={className} style={{ background: 'rgba(255,255,255,0.1)', padding: '2px 4px', borderRadius: '4px' }} {...props}>
                                                    {children}
                                                </code>
                                            )
                                        }
                                    }}
                                >
                                    {item.answer.length > 300 ? item.answer.substring(0, 300) + "..." : item.answer}
                                </ReactMarkdown>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
