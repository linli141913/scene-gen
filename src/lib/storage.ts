'use client';

// ── Favorites (Scene IDs) ──
const FAV_KEY = 'sceneforge_favorites';

export function getFavorites(): string[] {
    if (typeof window === 'undefined') return [];
    try {
        return JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
    } catch {
        return [];
    }
}

export function toggleFavorite(sceneId: string): string[] {
    const favs = getFavorites();
    const idx = favs.indexOf(sceneId);
    if (idx >= 0) {
        favs.splice(idx, 1);
    } else {
        favs.push(sceneId);
    }
    localStorage.setItem(FAV_KEY, JSON.stringify(favs));
    return favs;
}

export function isFavorite(sceneId: string): boolean {
    return getFavorites().includes(sceneId);
}

// ── History (Generated Images) ──
const HIST_KEY = 'sceneforge_history';
const MAX_HISTORY = 20;

export interface HistoryItem {
    id: string;
    imageUrl: string;
    prompt: string;
    sceneName: string;
    timestamp: number;
}

export function getHistory(): HistoryItem[] {
    if (typeof window === 'undefined') return [];
    try {
        return JSON.parse(localStorage.getItem(HIST_KEY) || '[]');
    } catch {
        return [];
    }
}

export function addToHistory(item: Omit<HistoryItem, 'id' | 'timestamp'>): HistoryItem[] {
    const history = getHistory();
    const newItem: HistoryItem = {
        ...item,
        id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
        timestamp: Date.now(),
    };
    history.unshift(newItem);
    // Keep only last MAX_HISTORY items
    const trimmed = history.slice(0, MAX_HISTORY);
    localStorage.setItem(HIST_KEY, JSON.stringify(trimmed));
    return trimmed;
}

export function clearHistory(): void {
    localStorage.removeItem(HIST_KEY);
}
