'use client';

import { PenLine } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface PromptInputProps {
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
}

export default function PromptInput({ value, onChange, disabled }: PromptInputProps) {
    const { t } = useLanguage();
    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <PenLine style={{ width: '14px', height: '14px', color: '#6b6b8d' }} />
                <label style={{ fontSize: '13px', fontWeight: 600, color: '#8b8ba0' }}>{t('prompt.title')}</label>
                <span style={{ fontSize: '10px', color: '#4a4a6a', marginLeft: 'auto', fontFamily: "'Orbitron', sans-serif" }}>CUSTOM</span>
            </div>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
                placeholder={t('prompt.placeholder')}
                style={{
                    width: '100%', minHeight: '180px', flex: 1, padding: '14px',
                    borderRadius: '10px', resize: 'none',
                    background: 'rgba(0,240,255,0.02)',
                    border: '1px solid rgba(0,240,255,0.1)',
                    color: '#e4e4f0', fontSize: '14px', lineHeight: 1.6,
                    outline: 'none', transition: 'all 0.3s',
                    fontFamily: "'Inter', sans-serif",
                    opacity: disabled ? 0.4 : 1,
                }}
                onFocus={e => {
                    e.currentTarget.style.borderColor = 'rgba(0,240,255,0.3)';
                    e.currentTarget.style.boxShadow = '0 0 20px rgba(0,240,255,0.05)';
                }}
                onBlur={e => {
                    e.currentTarget.style.borderColor = 'rgba(0,240,255,0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                }}
            />
        </div>
    );
}
