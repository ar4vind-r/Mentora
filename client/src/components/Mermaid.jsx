import React, { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
    startOnLoad: false,
    theme: 'dark',
    securityLevel: 'loose',
});

export default function Mermaid({ chart }) {
    const ref = useRef(null);

    useEffect(() => {
        if (ref.current && chart) {
            mermaid.render(`mermaid-${Date.now()}`, chart)
                .then(({ svg }) => {
                    if (ref.current) {
                        ref.current.innerHTML = svg;
                    }
                })
                .catch((error) => {
                    console.error("Mermaid Render Error:", error);
                    if (ref.current) {
                        ref.current.innerHTML = `<div style="color:red; font-size:0.8rem">Failed to render diagram</div>`;
                    }
                });
        }
    }, [chart]);

    return <div ref={ref} className="mermaid-chart" style={{ overflowX: 'auto', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }} />;
}
