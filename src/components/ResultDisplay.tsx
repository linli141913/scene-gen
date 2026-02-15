'use client';

import { Download, RotateCcw, ArrowRight } from 'lucide-react';

interface ResultDisplayProps {
    originalImage: string;
    generatedImage: string;
    prompt: string;
}

export default function ResultDisplay({ originalImage, generatedImage, prompt }: ResultDisplayProps) {
    const handleDownload = () => {
        const link = document.createElement('a');
        link.href = generatedImage;
        link.download = 'sceneforge-result.jpg';
        link.click();
    };

    return (
        <div className="animate-fade-in-up" style={{ maxWidth: '900px', margin: '0 auto' }}>
            {/* Header */}
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                <h2 style={{
                    fontSize: '24px', fontWeight: 800, marginBottom: '8px',
                    background: 'linear-gradient(90deg, #00f0ff, #b44aff)',
                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>
                    生成完成
                </h2>
                <p style={{ fontSize: '13px', color: '#6b6b8d', maxWidth: '400px', margin: '0 auto' }}>
                    {prompt}
                </p>
            </div>

            {/* Comparison */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '20px', alignItems: 'center' }}>
                {/* Original */}
                <div style={{
                    position: 'relative', borderRadius: '14px', overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.06)', background: 'rgba(15,15,35,0.5)',
                }}>
                    <span style={{
                        position: 'absolute', top: '10px', left: '10px', zIndex: 10,
                        fontSize: '9px', fontWeight: 700, color: '#6b6b8d',
                        background: 'rgba(10,10,26,0.8)', padding: '4px 10px',
                        borderRadius: '4px', fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.1em',
                    }}>ORIGINAL</span>
                    <img src={originalImage} alt="Original" style={{ width: '100%', height: 'auto', display: 'block' }} />
                </div>

                {/* Arrow */}
                <div style={{ color: '#4a4a6a' }}>
                    <ArrowRight style={{ width: '24px', height: '24px' }} />
                </div>

                {/* Generated */}
                <div style={{
                    position: 'relative', borderRadius: '14px', overflow: 'hidden',
                    border: '1px solid rgba(0,240,255,0.15)', background: 'rgba(0,240,255,0.02)',
                    boxShadow: '0 0 30px rgba(0,240,255,0.08)',
                }}>
                    <span style={{
                        position: 'absolute', top: '10px', left: '10px', zIndex: 10,
                        fontSize: '9px', fontWeight: 700, color: '#0a0a1a',
                        background: 'linear-gradient(90deg, #00f0ff, #b44aff)',
                        padding: '4px 10px', borderRadius: '4px',
                        fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.1em',
                        boxShadow: '0 0 12px rgba(0,240,255,0.3)',
                    }}>AI OUTPUT</span>
                    <img src={generatedImage} alt="Generated" style={{ width: '100%', height: 'auto', display: 'block' }} />
                </div>
            </div>

            {/* Actions */}
            <div style={{
                display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '32px',
            }}>
                <button onClick={handleDownload} className="btn-neon" style={{ padding: '14px 28px', fontSize: '14px' }}>
                    <Download style={{ width: '16px', height: '16px' }} />
                    下载图片
                </button>
                <button onClick={() => window.location.reload()} style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '14px 28px', borderRadius: '12px', fontSize: '14px', fontWeight: 600,
                    background: 'rgba(0,240,255,0.06)', border: '1px solid rgba(0,240,255,0.15)',
                    color: '#e4e4f0', cursor: 'pointer', transition: 'all 0.3s',
                }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(0,240,255,0.1)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(0,240,255,0.06)'; }}
                >
                    <RotateCcw style={{ width: '16px', height: '16px' }} />
                    重新生成
                </button>
            </div>
        </div>
    );
}
