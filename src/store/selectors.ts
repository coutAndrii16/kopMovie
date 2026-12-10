import { initialFilterValues, type FilterValues } from '../types/filters'
import type { RootState } from './index'

const filterKeys = Object.keys(initialFilterValues) as (keyof FilterValues)[]

export const selectIsFiltersDirty = (state: RootState): boolean =>
    filterKeys.some((key) => state.filters[key] !== initialFilterValues[key])

export const selectIsFavorite = (movieId: number) => (state: RootState): boolean =>
    state.favorites.includes(movieId)