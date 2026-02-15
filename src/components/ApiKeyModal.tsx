'use client';

import { useState, useEffect } from 'react';
import { Settings, Key, X, Check, Eye, EyeOff } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface ApiKeyModalProps {
    onKeyChange?: (key: string) => void;
}

const STORAGE_KEY = 'sceneforge_api_key';

export function getStoredApiKey(): string {
    if (typeof window === 'undefined') return '';
    return localStorage.getItem(STORAGE_KEY) || '';
}

export default function ApiKeyModal({ onKeyChange }: ApiKeyModalProps) {
    const { t } = useLanguage();
    const [isOpen, setIsOpen] = useState(false);
    const [apiKey, setApiKey] = useState('');
    const [showKey, setShowKey] = useState(false);
    const [saved, setSaved] = useState(false);
    const [hasKey, setHasKey] = useState(false);

    useEffect(() => {
        const stored = getStoredApiKey();
        if (stored) {
            setApiKey(stored);
            setHasKey(true);
        }
    }, []);

    const handleSave = () => {
        const trimmed = apiKey.trim();
        if (trimmed) {
            localStorage.setItem(STORAGE_KEY, trimmed);
            setHasKey(true);
        } else {
            localStorage.removeItem(STORAGE_KEY);
            setHasKey(false);
        }
        onKeyChange?.(trimmed);
        setSaved(true);
        setTimeout(() => {
            setSaved(false);
            setIsOpen(false);
        }, 1200);
    };

    const handleClear = () => {
        setApiKey('');
        localStorage.removeItem(STORAGE_KEY);
        setHasKey(false);
        onKeyChange?.('');
    };

    return (
        <>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(true)}
                style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    fontSize: '13px', cursor: 'pointer',
                    transition: 'all 0.3s',
                    background: 'none', border: 'none',
                    color: hasKey ? '#00f0ff' : '#ff4d4d',
                    textShadow: hasKey ? 'none' : '0 0 10px rgba(255, 77, 77, 0.6)',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = hasKey ? '#00f0ff' : '#ff8080'; }}
                onMouseLeave={e => { e.currentTarget.style.color = hasKey ? '#00f0ff' : '#ff4d4d'; }}
            >
                <Key style={{ width: '14px', height: '14px' }} />
                <span style={{ fontFamily: "'Orbitron', sans-serif", fontSize: '10px', letterSpacing: '0.1em' }}>
                    {hasKey ? 'KEY ✓' : 'API KEY'}
                </span>
            </button>

            {/* Modal Overlay */}
            {isOpen && (
                <div
                    style={{
                        position: 'fixed', inset: 0, zIndex: 1000,
                        background: 'rgba(10,10,26,0.85)', backdropFilter: 'blur(8px)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                    onClick={e => { if (e.target === e.currentTarget) setIsOpen(false); }}
                >
                    <div style={{
                        width: '100%', maxWidth: '460px', margin: '0 16px',
                        background: 'rgba(15,15,35,0.95)',
                        border: '1px solid rgba(0,240,255,0.15)',
                        borderRadius: '16px', padding: '32px',
                        boxShadow: '0 0 40px rgba(0,240,255,0.05), 0 20px 60px rgba(0,0,0,0.5)',
                    }}>
                        {/* Header */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{
                                    background: 'linear-gradient(135deg, #00f0ff, #b44aff)',
                                    padding: '8px', borderRadius: '10px',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                    <Settings style={{ width: '16px', height: '16px', color: '#0a0a1a' }} />
                                </div>
                                <div>
                                    <h3 style={{
                                        color: '#e4e4f0', fontSize: '16px', fontWeight: 700, margin: 0,
                                        fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.05em',
                                    }}>{t('apikey.title')}</h3>
                                    <p style={{ color: '#4a4a6a', fontSize: '11px', margin: '2px 0 0' }}>
                                        {t('apikey.desc')}
                                    </p>
                                </div>
                            </div>
                            <button
                                onClick={() => setIsOpen(false)}
                                style={{
                                    background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
                                    borderRadius: '8px', padding: '8px', cursor: 'pointer',
                                    color: '#e4e4f0', transition: 'all 0.2s',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,60,60,0.15)'; e.currentTarget.style.borderColor = 'rgba(255,60,60,0.3)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; }}
                            >
                                <X style={{ width: '18px', height: '18px' }} />
                            </button>
                        </div>

                        {/* Info */}
                        <div style={{
                            padding: '12px 14px', borderRadius: '8px', marginBottom: '20px',
                            background: 'rgba(0,240,255,0.04)', border: '1px solid rgba(0,240,255,0.08)',
                            fontSize: '12px', color: '#6b6b8d', lineHeight: 1.6,
                        }}>
                            {t('apikey.info')}
                        </div>

                        {/* Input */}
                        <label style={{
                            display: 'block', fontSize: '11px', fontWeight: 600,
                            color: '#8b8ba0', marginBottom: '8px',
                            fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.08em',
                        }}>
                            {t('apikey.label')}
                        </label>
                        <div style={{ position: 'relative', marginBottom: '20px' }}>
                            <input
                                type={showKey ? 'text' : 'password'}
                                value={apiKey}
                                onChange={e => setApiKey(e.target.value)}
                                placeholder={t('apikey.placeholder')}
                                style={{
                                    width: '100%', padding: '14px 44px 14px 14px',
                                    borderRadius: '10px', fontSize: '14px',
                                    background: 'rgba(0,240,255,0.02)',
                                    border: '1px solid rgba(0,240,255,0.1)',
                                    color: '#e4e4f0', outline: 'none',
                                    fontFamily: "'Inter', monospace",
                                    transition: 'border-color 0.3s',
                                    boxSizing: 'border-box',
                                }}
                                onFocus={e => { e.currentTarget.style.borderColor = 'rgba(0,240,255,0.3)'; }}
                                onBlur={e => { e.currentTarget.style.borderColor = 'rgba(0,240,255,0.1)'; }}
                            />
                            <button
                                onClick={() => setShowKey(!showKey)}
                                style={{
                                    position: 'absolute', right: '10px', top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    color: '#6b6b8d', padding: '4px',
                                }}
                            >
                                {showKey ?
                                    <EyeOff style={{ width: '16px', height: '16px' }} /> :
                                    <Eye style={{ width: '16px', height: '16px' }} />
                                }
                            </button>
                        </div>

                        {/* Buttons */}
                        <div style={{ display: 'flex', gap: '10px' }}>
                            {hasKey && (
                                <button
                                    onClick={handleClear}
                                    style={{
                                        flex: 1, padding: '12px', borderRadius: '10px',
                                        fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                                        background: 'rgba(255,60,60,0.08)',
                                        border: '1px solid rgba(255,60,60,0.2)',
                                        color: '#ff6b6b', transition: 'all 0.2s',
                                    }}
                                >
                                    {t('apikey.clear')}
                                </button>
                            )}
                            <button
                                onClick={handleSave}
                                disabled={!apiKey.trim()}
                                style={{
                                    flex: 2, padding: '12px', borderRadius: '10px',
                                    fontSize: '13px', fontWeight: 600, cursor: apiKey.trim() ? 'pointer' : 'not-allowed',
                                    background: saved ? 'rgba(0,255,120,0.1)' : 'linear-gradient(135deg, rgba(0,240,255,0.15), rgba(180,74,255,0.15))',
                                    border: saved ? '1px solid rgba(0,255,120,0.3)' : '1px solid rgba(0,240,255,0.2)',
                                    color: saved ? '#00ff78' : '#00f0ff',
                                    transition: 'all 0.3s',
                                    opacity: apiKey.trim() ? 1 : 0.4,
                                    fontFamily: "'Orbitron', sans-serif",
                                    letterSpacing: '0.08em',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                                }}
                            >
                                {saved ? <><Check style={{ width: '14px', height: '14px' }} /> {t('apikey.saved')}</> : t('apikey.save')}
                            </button>
                        </div>

                        {/* Close text button */}
                        <button
                            onClick={() => setIsOpen(false)}
                            style={{
                                width: '100%', marginTop: '12px', padding: '10px',
                                background: 'none', border: 'none', cursor: 'pointer',
                                color: '#6b6b8d', fontSize: '13px', transition: 'color 0.2s',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.color = '#e4e4f0'; }}
                            onMouseLeave={e => { e.currentTarget.style.color = '#6b6b8d'; }}
                        >
                            {t('apikey.close')}
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
