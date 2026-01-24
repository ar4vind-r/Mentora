import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Clock, CheckCircle, TrendingUp, Flame } from 'lucide-react';

const data = [
    { name: 'Mon', hours: 2.5 },
    { name: 'Tue', hours: 1.5 },
    { name: 'Wed', hours: 3.0 },
    { name: 'Thu', hours: 4.5 },
    { name: 'Fri', hours: 2.0 },
    { name: 'Sat', hours: 5.0 },
    { name: 'Sun', hours: 3.5 },
];

const progressData = [
    { subject: 'Mathematics', completed: 75 },
    { subject: 'Computer Science', completed: 45 },
    { subject: 'Physics', completed: 60 },
    { subject: 'General Knowledge', completed: 30 },
];

export default function Dashboard() {
    return (
        <div className="dashboard-container animate-fade-in">
            <div className="welcome-header">
                <h1>Welcome back, Alex! 👋</h1>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem' }}>You're on a 5-day streak. Keep it up!</p>
            </div>

            <div className="dashboard-grid">
                <StatCard icon={<Flame color="#f59e0b" />} title="Day Streak" value="5" />
                <StatCard icon={<Clock color="#3b82f6" />} title="Hours Learned" value="22.5" />
                <StatCard icon={<CheckCircle color="#10b981" />} title="Topics Mastered" value="12" />
                <StatCard icon={<TrendingUp color="#8b5cf6" />} title="Avg Score" value="92%" />
            </div>

            <div className="glass-panel chart-section">
                <h3 style={{ marginBottom: '1.5rem' }}>Weekly Learning Activity</h3>
                <div style={{ height: '300px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                            <XAxis dataKey="name" stroke="#9ca3af" tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                                itemStyle={{ color: '#fff' }}
                                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                            />
                            <Bar dataKey="hours" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="glass-panel chart-section">
                <h3 style={{ marginBottom: '1.5rem' }}>Subject Progress</h3>
                <div className="progress-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {progressData.map(item => (
                        <div key={item.subject}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span>{item.subject}</span>
                                <span>{item.completed}%</span>
                            </div>
                            <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden' }}>
                                <div style={{
                                    width: `${item.completed}%`,
                                    height: '100%',
                                    background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
                                    borderRadius: '4px'
                                }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon, title, value }) {
    return (
        <div className="glass-panel stat-card">
            <div className="stat-info">
                <h3>{title}</h3>
                <div className="value">{value}</div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '10px', borderRadius: '10px' }}>
                {icon}
            </div>
        </div>
    );
}
