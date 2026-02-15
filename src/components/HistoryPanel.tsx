'use client';

import { useState, useEffect } from 'react';
import { History, Trash2, X, Clock } from 'lucide-react';
import { getHistory, clearHistory, HistoryItem } from '@/lib/storage';
import { useLanguage } from '@/contexts/LanguageContext';

interface HistoryPanelProps {
    onSelectImage?: (imageUrl: string, prompt: string) => void;
}

export default function HistoryPanel({ onSelectImage }: HistoryPanelProps) {
    const { t } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [items, setItems] = useState<HistoryItem[]>([]);

    useEffect(() => {
        setItems(getHistory());
    }, [isOpen]);

    const handleClear = () => {
        clearHistory();
        setItems([]);
    };

    const formatTime = (ts: number) => {
        const d = new Date(ts);
        return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
    };

    return (
        <>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(true)}
                style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    cursor: 'pointer', background: 'none', border: 'none',
                    color: '#6b6b8d', transition: 'all 0.3s',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = '#00f0ff'; }}
                onMouseLeave={e => { e.currentTarget.style.color = '#6b6b8d'; }}
            >
                <History style={{ width: '14px', height: '14px' }} />
                <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '10px', letterSpacing: '0.1em' }}>
                    {t('nav.history')}
                </span>
            </button>

            {/* Slide-in Panel */}
            {isOpen && (
                <div
                    style={{
                        position: 'fixed', inset: 0, zIndex: 1000,
                        background: 'rgba(10,10,26,0.7)', backdropFilter: 'blur(4px)',
                    }}
                    onClick={e => { if (e.target === e.currentTarget) setIsOpen(false); }}
                >
                    <div style={{
                        position: 'absolute', right: 0, top: 0, bottom: 0,
                        width: '100%', maxWidth: '380px',
                        background: 'rgba(15,15,35,0.98)',
                        borderLeft: '1px solid rgba(0,240,255,0.1)',
                        boxShadow: '-10px 0 40px rgba(0,0,0,0.5)',
                        display: 'flex', flexDirection: 'column',
                        animation: 'slideInRight 0.3s ease',
                    }}>
                        {/* Header */}
                        <div style={{
                            padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                            borderBottom: '1px solid rgba(0,240,255,0.08)',
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <Clock style={{ width: '16px', height: '16px', color: '#00f0ff' }} />
                                <h3 style={{
                                    color: '#e4e4f0', fontSize: '14px', fontWeight: 700, margin: 0,
                                    fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.05em',
                                }}>{t('history.title')}</h3>
                                <span style={{ fontSize: '11px', color: '#4a4a6a' }}>({items.length})</span>
                            </div>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {items.length > 0 && (
                                    <button
                                        onClick={handleClear}
                                        style={{
                                            background: 'rgba(255,60,60,0.08)', border: '1px solid rgba(255,60,60,0.2)',
                                            borderRadius: '6px', padding: '6px 10px', cursor: 'pointer',
                                            color: '#ff6b6b', fontSize: '11px',
                                            display: 'flex', alignItems: 'center', gap: '4px',
                                        }}
                                    >
                                        <Trash2 style={{ width: '12px', height: '12px' }} />
                                        {t('history.clear')}
                                    </button>
                                )}
                                <button
                                    onClick={() => setIsOpen(false)}
                                    style={{
                                        background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                                        borderRadius: '6px', padding: '6px', cursor: 'pointer', color: '#e4e4f0',
                                    }}
                                >
                                    <X style={{ width: '16px', height: '16px' }} />
                                </button>
                            </div>
                        </div>

                        {/* History Items */}
                        <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
                            {items.length === 0 ? (
                                <div style={{
                                    textAlign: 'center', padding: '60px 20px',
                                    color: '#4a4a6a', fontSize: '13px',
                                }}>
                                    <History style={{ width: '32px', height: '32px', marginBottom: '12px', opacity: 0.3 }} />
                                    <p>{t('history.empty')}</p>
                                    <p style={{ fontSize: '11px', marginTop: '4px' }}>{t('history.empty_desc')}</p>
                                </div>
                            ) : (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {items.map(item => (
                                        <div
                                            key={item.id}
                                            onClick={() => {
                                                onSelectImage?.(item.imageUrl, item.prompt);
                                                setIsOpen(false);
                                            }}
                                            style={{
                                                borderRadius: '10px', overflow: 'hidden', cursor: 'pointer',
                                                background: 'rgba(255,255,255,0.02)',
                                                border: '1px solid rgba(255,255,255,0.06)',
                                                transition: 'all 0.2s',
                                            }}
                                            onMouseEnter={e => {
                                                e.currentTarget.style.borderColor = 'rgba(0,240,255,0.2)';
                                                e.currentTarget.style.background = 'rgba(0,240,255,0.03)';
                                            }}
                                            onMouseLeave={e => {
                                                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                                                e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                                            }}
                                        >
                                            {/* Image Preview */}
                                            <div style={{
                                                width: '100%', height: '160px', overflow: 'hidden',
                                                background: 'rgba(0,0,0,0.3)',
                                            }}>
                                                <img
                                                    src={item.imageUrl}
                                                    alt={item.sceneName}
                                                    style={{
                                                        width: '100%', height: '100%',
                                                        objectFit: 'cover',
                                                    }}
                                                />
                                            </div>
                                            {/* Info */}
                                            <div style={{ padding: '10px 12px' }}>
                                                <div style={{
                                                    fontSize: '12px', fontWeight: 600, color: '#e4e4f0',
                                                    marginBottom: '4px',
                                                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                                                }}>
                                                    {item.sceneName}
                                                </div>
                                                <div style={{
                                                    fontSize: '10px', color: '#4a4a6a',
                                                    display: 'flex', alignItems: 'center', gap: '4px',
                                                }}>
                                                    <Clock style={{ width: '10px', height: '10px' }} />
                                                    {formatTime(item.timestamp)}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
