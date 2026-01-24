import React from 'react';

export default function Settings() {
    return (
        <div className="dashboard-container animate-fade-in">
            <h1>Settings</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h3>Profile</h3>
                    <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <div className="avatar user" style={{ width: '60px', height: '60px', fontSize: '1.5rem' }}>You</div>
                        <div>
                            <div style={{ fontWeight: 'bold' }}>Alex Student</div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Grade 10 • Science Stream</div>
                        </div>
                    </div>
                </div>

                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <h3>Learning Preferences</h3>
                    <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span>Difficulty Level</span>
                            <span style={{ color: 'var(--primary)' }}>Intermediate</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span>Preferred Learning Style</span>
                            <span style={{ color: 'var(--secondary)' }}>Visual & Interactive</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
