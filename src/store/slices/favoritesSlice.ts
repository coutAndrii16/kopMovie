import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { persisted } from '../persist'

// Стан — масив id обраних фільмів.
const favoritesSlice = createSlice({
    name: 'favorites',
    initialState: persisted.favorites ?? ([] as number[]),
    reducers: {
        toggleFavorite: (ids, action: PayloadAction<number>) => {
            const index = ids.indexOf(action.payload)
            if (index === -1) ids.push(action.payload)
            else ids.splice(index, 1)
        },
    },
})

export const { toggleFavorite } = favoritesSlice.actions
export default favoritesSlice.reducer