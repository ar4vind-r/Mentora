import React from 'react';
import { Play } from 'lucide-react';

export default function VideoCard({ query }) {
    const handlePlay = () => {
        // Open YouTube search in a new tab
        window.open(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, '_blank');
    };

    // Generate a dynamic thumbnail based on the query using Pollinations
    // Adding "youtube thumbnail" to prompt to get a specific style
    const queryStr = encodeURIComponent("educational youtube video thumbnail " + query);
    const thumbUrl = `https://image.pollinations.ai/prompt/${queryStr}?width=480&height=270&nologo=true`;

    return (
        <div className="video-card glass-panel" style={{
            marginTop: '1.5rem',
            marginBottom: '1rem',
            overflow: 'hidden',
            padding: 0,
            position: 'relative',
            cursor: 'pointer',
            border: '1px solid rgba(255,255,255,0.1)',
            maxWidth: '400px'
        }} onClick={handlePlay}>

            {/* Thumbnail */}
            <div style={{ position: 'relative', width: '100%', aspectRatio: '16/9', background: '#000' }}>
                <img
                    src={thumbUrl}
                    alt="Video Thumbnail"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }}
                    loading="lazy"
                />

                {/* Play Button Overlay */}
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: 'rgba(255, 0, 0, 0.8)',
                    borderRadius: '50%',
                    width: '60px',
                    height: '60px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.4)'
                }}>
                    <Play size={30} fill="white" color="white" style={{ marginLeft: '4px' }} />
                </div>
            </div>

            {/* Info */}
            <div style={{ padding: '1rem' }}>
                <h4 style={{ margin: 0, fontSize: '1rem', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ background: 'red', borderRadius: '4px', padding: '2px 6px', fontSize: '0.7rem', fontWeight: 'bold' }}>HD</span>
                    Watch Video: {query}
                </h4>
                <p style={{ margin: '0.5rem 0 0 0', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Click to watch related educational videos on YouTube.
                </p>
            </div>
        </div>
    );
}
