import { createContext } from 'react'
import type { MovieCatalogState } from '../hooks/useMovieCatalog'
import type { Genre } from '../types/tmdb'

export type CatalogContextValue = MovieCatalogState & { genres: Genre[] }

export const CatalogContext = createContext<CatalogContextValue | null>(null)