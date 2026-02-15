'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { en, zh, Dictionary } from '@/lib/dictionaries';

type Language = 'zh' | 'en';

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: keyof Dictionary, params?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [language, setLanguage] = useState<Language>('zh');

    // Hydrate from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('sceneforge_lang') as Language;
        if (saved && (saved === 'zh' || saved === 'en')) {
            setLanguage(saved);
        }
    }, []);

    const handleSetLanguage = (lang: Language) => {
        setLanguage(lang);
        localStorage.setItem('sceneforge_lang', lang);
    };

    const t = (key: keyof Dictionary, params?: Record<string, string | number>): string => {
        const dict = language === 'zh' ? zh : en;
        let str = dict[key] || key;
        if (params) {
            Object.entries(params).forEach(([k, v]) => {
                str = str.replace(`{${k}}`, String(v));
            });
        }
        return str;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
