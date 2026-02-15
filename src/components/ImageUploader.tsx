'use client';

import { useState, useRef, useCallback } from 'react';
import { UploadCloud, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/contexts/LanguageContext';

interface ImageUploaderProps {
    onImageSelect: (file: File, previewUrl: string) => void;
    currentImage: string | null;
}

export default function ImageUploader({ onImageSelect, currentImage }: ImageUploaderProps) {
    const { t } = useLanguage();
    const [isDragOver, setIsDragOver] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFile = useCallback((file: File) => {
        if (!file.type.startsWith('image/')) return;
        const url = URL.createObjectURL(file);
        onImageSelect(file, url);
    }, [onImageSelect]);

    const handleDrop = useCallback((e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
    }, [handleFile]);

    const handleClick = () => fileInputRef.current?.click();
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
    };

    if (currentImage) {
        return (
            <div style={{
                position: 'relative', borderRadius: '12px', overflow: 'hidden',
                background: 'rgba(0,240,255,0.02)', border: '1px solid rgba(0,240,255,0.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                aspectRatio: '4/3', cursor: 'pointer',
            }}
                className="group"
                onClick={handleClick}
            >
                <img src={currentImage} alt="Product" style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', padding: '16px' }} />
                <div style={{
                    position: 'absolute', inset: 0,
                    background: 'rgba(10,10,26,0.7)', backdropFilter: 'blur(4px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    opacity: 0, transition: 'opacity 0.3s',
                }} className="group-hover:!opacity-100">
                    <button style={{
                        display: 'flex', alignItems: 'center', gap: '8px',
                        padding: '10px 20px', borderRadius: '8px',
                        background: 'rgba(0,240,255,0.15)', border: '1px solid rgba(0,240,255,0.3)',
                        color: '#00f0ff', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                    }}>
                        <RefreshCw style={{ width: '14px', height: '14px' }} />
                        {t('upload.modify')}
                    </button>
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" onChange={handleInputChange} style={{ display: 'none' }} />
            </div>
        );
    }

    return (
        <div
            onClick={handleClick}
            onDrop={handleDrop}
            onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
            onDragLeave={() => setIsDragOver(false)}
            className={cn("cyber-upload", isDragOver && "drag-over")}
            style={{ aspectRatio: '4/3', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}
        >
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleInputChange} style={{ display: 'none' }} />

            <div style={{
                padding: '16px', borderRadius: '12px', marginBottom: '16px',
                background: isDragOver ? 'rgba(0,240,255,0.1)' : 'rgba(0,240,255,0.04)',
                transition: 'all 0.3s',
            }}>
                <UploadCloud style={{ width: '36px', height: '36px', color: isDragOver ? '#00f0ff' : '#4a4a6a' }} />
            </div>
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#e4e4f0', marginBottom: '4px' }}>
                {isDragOver ? t('upload.drag') : t('upload.drag')}
            </h3>
            <p style={{ fontSize: '13px', color: '#6b6b8d' }}>{t('upload.formats')}</p>
            <div style={{ display: 'flex', gap: '6px', marginTop: '16px' }}>
                {['JPG', 'PNG', 'WebP'].map(f => (
                    <span key={f} style={{
                        fontSize: '10px', fontWeight: 600, fontFamily: "'Orbitron', sans-serif",
                        color: '#6b6b8d', background: 'rgba(0,240,255,0.05)',
                        border: '1px solid rgba(0,240,255,0.1)',
                        padding: '2px 8px', borderRadius: '4px',
                    }}>{f}</span>
                ))}
            </div>
        </div>
    );
}
