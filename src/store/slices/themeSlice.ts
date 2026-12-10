import { createSlice } from '@reduxjs/toolkit'
import { persisted } from '../persist'

export type Theme = 'light' | 'dark'

const systemTheme: Theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
const initialState: Theme = persisted.theme ?? systemTheme

const themeSlice = createSlice({
    name: 'theme',
    initialState,
    reducers: {
        toggleTheme: (theme) => (theme === 'dark' ? 'light' : 'dark'),
    },
})

export const { toggleTheme } = themeSlice.actions
export default themeSlice.reducer