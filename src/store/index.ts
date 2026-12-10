import { configureStore } from '@reduxjs/toolkit'
import theme from './slices/themeSlice'
import filters from './slices/filtersSlice'
import favorites from './slices/favoritesSlice'
import chart from './slices/chartSlice'
import catalogPage from './slices/catalogPageSlice'
import { savePersisted } from './persist'

// Єдине джерело істини. У localStorage потрапляють лише тема, обране й тип графіка
// (читаються в initialState слайсів); фільтри й сторінка після перезавантаження скидаються.
export const store = configureStore({
    reducer: { theme, filters, favorites, chart, catalogPage },
})

store.subscribe(() => {
    const { theme, favorites, chart } = store.getState()
    savePersisted({ theme, favorites, chart })
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch