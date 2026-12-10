import { createSlice } from '@reduxjs/toolkit'

export type Theme = 'light' | 'dark'

const initialState: Theme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'

const themeSlice = createSlice({
    name: 'theme',
    initialState: initialState as Theme,
    reducers: {
        toggleTheme: (theme) => (theme === 'dark' ? 'light' : 'dark'),
    },
})

export const { toggleTheme } = themeSlice.actions
export default themeSlice.reducer