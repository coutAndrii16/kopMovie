import type { ChartType } from '../types/chart'
import type { Theme } from './slices/themeSlice'

const STORAGE_KEY = 'cineboard-store'

export interface PersistedState {
    theme: Theme
    favorites: number[]
    chart: ChartType
}

// Читає лише валідні поля; усе зіпсоване ігнорується, і діє initialState слайсу.
export function loadPersisted(): Partial<PersistedState> {
    try {
        const raw: Partial<PersistedState> = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
        const result: Partial<PersistedState> = {}
        if (raw.theme === 'light' || raw.theme === 'dark') result.theme = raw.theme
        if (Array.isArray(raw.favorites) && raw.favorites.every((id) => typeof id === 'number')) {
            result.favorites = raw.favorites
        }
        if (raw.chart === 'bar' || raw.chart === 'line' || raw.chart === 'area') result.chart = raw.chart
        return result
    } catch {
        return {}
    }
}

export function savePersisted(state: PersistedState): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
        // сховище недоступне — стан просто не збережеться
    }
}
// Читається один раз при старті; слайси беруть звідси початкові значення.
export const persisted = loadPersisted()