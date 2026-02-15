'use client';

import { startTransition, useState, useMemo, useRef, useCallback, useEffect } from 'react';
import { Search, ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { SCENES, CATEGORIES } from '@/data/scenes';
import { getFavorites, toggleFavorite } from '@/lib/storage';
import { useLanguage } from '@/contexts/LanguageContext';

interface SceneSelectorProps {
    selectedScene: string;
    onSelect: (prompt: string) => void;
    disabled: boolean;
}

const PAGE_SIZE = 12;

function hexToRgb(hex: string): string {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r},${g},${b}`;
}

export default function SceneSelector({ selectedScene, onSelect, disabled }: SceneSelectorProps) {
    const { t } = useLanguage();
    const [activeCategory, setActiveCategory] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
    const tabsRef = useRef<HTMLDivElement>(null);
    const [favorites, setFavorites] = useState<string[]>([]); // Start empty to avoid hydration mismatch

    // Hydrate favorites on client mount
    useEffect(() => {
        setFavorites(getFavorites());
    }, []);

    const handleToggleFav = useCallback((e: React.MouseEvent, sceneId: string) => {
        e.stopPropagation();
        const updated = toggleFavorite(sceneId);
        setFavorites([...updated]);
    }, []);

    /* ── Filtered scenes ── */
    const filteredScenes = useMemo(() => {
        let scenes = SCENES;
        if (activeCategory === 'favorites') {
            scenes = scenes.filter(s => favorites.includes(s.id));
        } else if (activeCategory !== 'all') {
            scenes = scenes.filter(s => s.category === activeCategory);
        }
        if (searchQuery.trim()) {
            const q = searchQuery.trim().toLowerCase();
            scenes = scenes.filter(s =>
                s.label.toLowerCase().includes(q) ||
                s.prompt.toLowerCase().includes(q)
            );
        }
        return scenes;
    }, [activeCategory, searchQuery, favorites]);

    const visibleScenes = filteredScenes.slice(0, visibleCount);
    const hasMore = filteredScenes.length > visibleCount;
    const isExpanded = visibleCount > PAGE_SIZE;

    /* ── Category counts ── */
    const categoryCounts = useMemo(() => {
        const counts: Record<string, number> = { all: SCENES.length, favorites: favorites.length };
        for (const s of SCENES) {
            counts[s.category] = (counts[s.category] || 0) + 1;
        }
        return counts;
    }, [favorites]);

    /* ── Tab scroll helpers ── */
    const scrollTabs = (dir: 'left' | 'right') => {
        tabsRef.current?.scrollBy({ left: dir === 'left' ? -160 : 160, behavior: 'smooth' });
    };

    return (
        <div>
            {/* ── Search Bar ── */}
            <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '8px 12px', borderRadius: '8px', marginBottom: '12px',
                background: 'rgba(0,240,255,0.03)',
                border: '1px solid rgba(0,240,255,0.1)',
                transition: 'all 0.3s',
            }}>
                <Search style={{ width: '14px', height: '14px', color: '#4a4a6a', flexShrink: 0 }} />
                <input
                    value={searchQuery}
                    onChange={e => { setSearchQuery(e.target.value); setVisibleCount(PAGE_SIZE); }}
                    placeholder={t('scene.search')}
                    disabled={disabled}
                    style={{
                        flex: 1, background: 'transparent', border: 'none', outline: 'none',
                        color: '#e4e4f0', fontSize: '13px', fontFamily: "'Inter', sans-serif",
                    }}
                />
                {searchQuery && (
                    <button
                        onClick={() => setSearchQuery('')}
                        style={{
                            background: 'none', border: 'none', color: '#6b6b8d',
                            cursor: 'pointer', fontSize: '14px', padding: '0 2px',
                        }}
                    >✕</button>
                )}
            </div>

            {/* ── Category Tabs ── */}
            <div style={{ position: 'relative', marginBottom: '14px' }}>
                {/* Scroll arrows */}
                <button
                    onClick={() => scrollTabs('left')}
                    style={{
                        position: 'absolute', left: '-4px', top: '50%', transform: 'translateY(-50%)',
                        zIndex: 2, width: '32px', height: '32px', borderRadius: '50%',
                        background: 'rgba(15,15,35,0.9)',
                        border: '1px solid rgba(0,240,255,0.3)',
                        cursor: 'pointer', color: '#00f0ff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 10px rgba(0,240,255,0.15)',
                        transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={e => {
                        e.currentTarget.style.background = 'rgba(0,240,255,0.15)';
                        e.currentTarget.style.boxShadow = '0 0 16px rgba(0,240,255,0.3)';
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.background = 'rgba(15,15,35,0.9)';
                        e.currentTarget.style.boxShadow = '0 0 10px rgba(0,240,255,0.15)';
                    }}
                >
                    <ChevronLeft style={{ width: '18px', height: '18px' }} />
                </button>
                <button
                    onClick={() => scrollTabs('right')}
                    style={{
                        position: 'absolute', right: '-4px', top: '50%', transform: 'translateY(-50%)',
                        zIndex: 2, width: '32px', height: '32px', borderRadius: '50%',
                        background: 'rgba(15,15,35,0.9)',
                        border: '1px solid rgba(0,240,255,0.3)',
                        cursor: 'pointer', color: '#00f0ff',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 0 10px rgba(0,240,255,0.15)',
                        transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={e => {
                        e.currentTarget.style.background = 'rgba(0,240,255,0.15)';
                        e.currentTarget.style.boxShadow = '0 0 16px rgba(0,240,255,0.3)';
                    }}
                    onMouseLeave={e => {
                        e.currentTarget.style.background = 'rgba(15,15,35,0.9)';
                        e.currentTarget.style.boxShadow = '0 0 10px rgba(0,240,255,0.15)';
                    }}
                >
                    <ChevronRight style={{ width: '18px', height: '18px' }} />
                </button>

                {/* Scrollable tabs */}
                <div
                    ref={tabsRef}
                    style={{
                        display: 'flex', gap: '6px', overflowX: 'auto', padding: '2px 28px',
                        scrollbarWidth: 'none', msOverflowStyle: 'none',
                    }}
                >
                    <button
                        key="all"
                        onClick={() => { setActiveCategory('all'); setVisibleCount(PAGE_SIZE); }}
                        disabled={disabled}
                        style={{
                            flexShrink: 0, padding: '5px 12px', borderRadius: '6px',
                            fontSize: '11px', fontWeight: 600, cursor: disabled ? 'not-allowed' : 'pointer',
                            whiteSpace: 'nowrap', transition: 'all 0.25s',
                            background: activeCategory === 'all' ? 'rgba(0,240,255,0.12)' : 'rgba(255,255,255,0.02)',
                            border: `1px solid ${activeCategory === 'all' ? 'rgba(0,240,255,0.3)' : 'rgba(255,255,255,0.05)'}`,
                            color: activeCategory === 'all' ? '#00f0ff' : '#6b6b8d',
                            boxShadow: activeCategory === 'all' ? '0 0 10px rgba(0,240,255,0.08)' : 'none',
                        }}
                    >
                        {t('scene.tab.all')}
                        <span style={{ marginLeft: '4px', fontSize: '9px', opacity: 0.6 }}>{SCENES.length}</span>
                    </button>
                    <button
                        key="favorites"
                        onClick={() => { setActiveCategory('favorites'); setVisibleCount(PAGE_SIZE); }}
                        disabled={disabled}
                        style={{
                            flexShrink: 0, padding: '5px 12px', borderRadius: '6px',
                            fontSize: '11px', fontWeight: 600, cursor: disabled ? 'not-allowed' : 'pointer',
                            whiteSpace: 'nowrap', transition: 'all 0.25s',
                            background: activeCategory === 'favorites' ? 'rgba(0,240,255,0.12)' : 'rgba(255,255,255,0.02)',
                            border: `1px solid ${activeCategory === 'favorites' ? 'rgba(0,240,255,0.3)' : 'rgba(255,255,255,0.05)'}`,
                            color: activeCategory === 'favorites' ? '#00f0ff' : '#6b6b8d',
                            boxShadow: activeCategory === 'favorites' ? '0 0 10px rgba(0,240,255,0.08)' : 'none',
                        }}
                    >
                        {t('scene.tab.fav')}
                        <span style={{ marginLeft: '4px', fontSize: '9px', opacity: 0.6 }}>{favorites.length}</span>
                    </button>
                    {CATEGORIES.filter(c => c.id !== 'all').map(cat => {
                        const isActive = activeCategory === cat.id;
                        const count = categoryCounts[cat.id] || 0;
                        return (
                            <button
                                key={cat.id}
                                onClick={() => { setActiveCategory(cat.id); setVisibleCount(PAGE_SIZE); }}
                                disabled={disabled}
                                style={{
                                    flexShrink: 0, padding: '5px 12px', borderRadius: '6px',
                                    fontSize: '11px', fontWeight: 600, cursor: disabled ? 'not-allowed' : 'pointer',
                                    whiteSpace: 'nowrap', transition: 'all 0.25s',
                                    background: isActive ? 'rgba(0,240,255,0.12)' : 'rgba(255,255,255,0.02)',
                                    border: `1px solid ${isActive ? 'rgba(0,240,255,0.3)' : 'rgba(255,255,255,0.05)'}`,
                                    color: isActive ? '#00f0ff' : '#6b6b8d',
                                    boxShadow: isActive ? '0 0 10px rgba(0,240,255,0.08)' : 'none',
                                }}
                            >
                                {cat.label}
                                <span style={{ marginLeft: '4px', fontSize: '9px', opacity: 0.6 }}>{count}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* ── Results count ── */}
            <div style={{
                fontSize: '10px', color: '#4a4a6a', marginBottom: '10px',
                fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.1em',
            }}>
                {filteredScenes.length === 0
                    ? t('scene.no_results')
                    : t('scene.showing_results', { count: Math.min(visibleCount, filteredScenes.length), total: filteredScenes.length })}
            </div>

            {/* ── Scene Grid ── */}
            <div className="scene-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
                {visibleScenes.map(scene => {
                    const Icon = scene.icon;
                    const isSelected = selectedScene === scene.prompt;
                    return (
                        <div
                            role="button"
                            tabIndex={disabled ? -1 : 0}
                            key={scene.id}
                            onClick={() => !disabled && onSelect(scene.prompt)}
                            onKeyDown={(e) => {
                                if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
                                    e.preventDefault();
                                    onSelect(scene.prompt);
                                }
                            }}
                            className="group relative overflow-hidden rounded-xl transition-all duration-300"
                            style={{
                                background: isSelected ? 'rgba(0,240,255,0.1)' : 'rgba(255,255,255,0.03)',
                                border: isSelected ? `1px solid ${scene.glow}` : '1px solid rgba(255,255,255,0.08)',
                                boxShadow: isSelected ? `0 0 20px ${scene.glow}40` : 'none',
                                cursor: disabled ? 'not-allowed' : 'pointer',
                                opacity: disabled ? 0.6 : 1,
                                textAlign: 'left', // specific for button reset
                                padding: 0,
                            }}
                            onMouseEnter={(e) => {
                                if (!disabled && !isSelected) {
                                    (e.currentTarget as HTMLElement).style.borderColor = scene.glow;
                                    (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
                                    (e.currentTarget as HTMLElement).style.boxShadow = `0 4px 20px ${scene.glow}20`;
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!disabled && !isSelected) {
                                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)';
                                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                                    (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                                }
                            }}
                        >
                            {/* ── Gradient Preview Banner ── */}
                            <div style={{
                                width: '100%', height: '56px', position: 'relative',
                                background: `linear-gradient(135deg, ${scene.glow}18, ${scene.glow}08 40%, transparent 80%)`,
                                borderBottom: `1px solid ${isSelected ? scene.glow + '30' : 'rgba(255,255,255,0.04)'}`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                            }}>
                                {/* Decorative dots */}
                                <div style={{
                                    position: 'absolute', top: '6px', left: '8px',
                                    display: 'flex', gap: '3px',
                                }}>
                                    <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: scene.glow + '40' }} />
                                    <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: scene.glow + '25' }} />
                                    <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: scene.glow + '15' }} />
                                </div>
                                {/* Category tag */}
                                <span style={{
                                    position: 'absolute', top: '5px', right: '6px',
                                    fontSize: '8px', color: isSelected ? scene.glow : '#4a4a6a',
                                    fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.05em',
                                }}>
                                    {CATEGORIES.find(c => c.id === scene.category)?.label.slice(0, 2) || ''}
                                </span>
                                {/* Star / Favorite toggle */}
                                <button
                                    onClick={(e) => handleToggleFav(e, scene.id)}
                                    style={{
                                        position: 'absolute', bottom: '4px', right: '6px',
                                        background: 'none', border: 'none', cursor: 'pointer',
                                        padding: '2px', transition: 'all 0.2s',
                                        color: favorites.includes(scene.id) ? '#ffd700' : '#4a4a6a',
                                        filter: favorites.includes(scene.id) ? 'drop-shadow(0 0 4px rgba(255,215,0,0.4))' : 'none',
                                    }}
                                >
                                    <Star style={{ width: '12px', height: '12px', fill: favorites.includes(scene.id) ? '#ffd700' : 'none' }} />
                                </button>
                                {/* Icon */}
                                <Icon style={{
                                    width: '24px', height: '24px',
                                    color: isSelected ? scene.glow : '#6b6b8d',
                                    filter: isSelected ? `drop-shadow(0 0 8px ${scene.glow})` : 'none',
                                    transition: 'all 0.25s',
                                }} />
                            </div>
                            {/* ── Label ── */}
                            <div style={{ padding: '8px 6px 10px', textAlign: 'center' }}>
                                <span style={{
                                    fontSize: '11px', fontWeight: 600,
                                    color: isSelected ? scene.glow : '#8b8ba0',
                                    transition: 'color 0.25s',
                                }}>{scene.label}</span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* ── Show More / Collapse ── */}
            {(hasMore || isExpanded) && (
                <button
                    onClick={() => setVisibleCount(prev => hasMore ? prev + PAGE_SIZE : PAGE_SIZE)}
                    disabled={disabled}
                    style={{
                        width: '100%', marginTop: '12px', padding: '10px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                        borderRadius: '8px', cursor: 'pointer',
                        background: 'rgba(0,240,255,0.03)', border: '1px solid rgba(0,240,255,0.08)',
                        color: '#6b6b8d', fontSize: '12px', fontWeight: 600,
                        transition: 'all 0.25s',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#00f0ff'; e.currentTarget.style.borderColor = 'rgba(0,240,255,0.2)'; }}
                    onMouseLeave={e => { e.currentTarget.style.color = '#6b6b8d'; e.currentTarget.style.borderColor = 'rgba(0,240,255,0.08)'; }}
                >
                    {hasMore ? (
                        <><ChevronDown style={{ width: '14px', height: '14px' }} /> 加载更多 ({filteredScenes.length - visibleCount} 个)</>
                    ) : (
                        <><ChevronUp style={{ width: '14px', height: '14px' }} /> 收起</>
                    )}
                </button>
            )}
        </div>
    );
}
