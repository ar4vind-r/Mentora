import React from 'react';

const Dashboard = () => {
    return (
        <div className="dashboard-container" style={{ padding: '2rem', height: '100%', overflowY: 'auto' }}>
            <header style={{ marginBottom: '2rem' }}>
                <h2>Welcome back, Student!</h2>
                <p style={{ color: 'var(--text-secondary)' }}>Ready to continue your streak?</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                {/* Streak Card */}
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '2.5rem' }}>🔥</div>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', color: 'var(--warning)' }}>12 Days</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Current Learning Streak</p>
                    </div>
                </div>

                {/* Time Spent Card */}
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ fontSize: '2.5rem' }}>⏳</div>
                    <div>
                        <h3 style={{ fontSize: '1.5rem', color: 'var(--accent-secondary)' }}>4.5 Hrs</h3>
                        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Focused this week</p>
                    </div>
                </div>
            </div>

            <section>
                <h3 style={{ marginBottom: '1rem' }}>Subject Progress</h3>
                <div className="glass-panel" style={{ padding: '1.5rem' }}>
                    {[
                        { subject: 'Mathematics', progress: 75, color: '#f59e0b' },
                        { subject: 'Computer Science', progress: 45, color: '#6366f1' },
                        { subject: 'Geography', progress: 90, color: '#10b981' },
                    ].map((item) => (
                        <div key={item.subject} style={{ marginBottom: '1.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span>{item.subject}</span>
                                <span>{item.progress}%</span>
                            </div>
                            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                                <div
                                    style={{
                                        height: '100%',
                                        width: `${item.progress}%`,
                                        background: item.color,
                                        transition: 'width 1s ease-in-out'
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
