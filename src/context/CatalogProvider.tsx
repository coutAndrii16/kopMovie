import type { ReactNode } from 'react'
import { CatalogContext } from './CatalogContext'
import { fetchGenres } from '../api/tmdb'
import { useFetch } from '../hooks/useFetch'
import { useMovieCatalog } from '../hooks/useMovieCatalog'

// Provider живе вище за Routes, тому фільтри, сторінка й результати зберігаються,
// коли користувач іде на /movie/:id і повертається «Назад».
export default function CatalogProvider({ children }: { children: ReactNode }) {
    const catalog = useMovieCatalog()
    const genresState = useFetch(fetchGenres, undefined)
    const value = { ...catalog, genres: genresState.data?.genres ?? [] }

    return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
}