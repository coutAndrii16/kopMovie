import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

// key — набір фільтрів, для якого діє сторінка; інший набір → сторінка вважається першою.
const catalogPageSlice = createSlice({
    name: 'catalogPage',
    initialState: { page: 1, key: '' },
    reducers: {
        setCatalogPage: (_state, action: PayloadAction<{ page: number; key: string }>) => action.payload,
    },
})

export const { setCatalogPage } = catalogPageSlice.actions
export default catalogPageSlice.reducer