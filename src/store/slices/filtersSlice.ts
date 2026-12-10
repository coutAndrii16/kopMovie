import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { initialFilterValues, type FilterValues } from '../../types/filters'

// Дискримінований union: для кожного поля значення має свій тип.
export type FilterChange = { [K in keyof FilterValues]: { field: K; value: FilterValues[K] } }[keyof FilterValues]

const filtersSlice = createSlice({
    name: 'filters',
    initialState: initialFilterValues,
    reducers: {
        setFilter: (filters, action: PayloadAction<FilterChange>) => {
            Object.assign(filters, { [action.payload.field]: action.payload.value })
        },
        resetFilters: () => initialFilterValues,
    },
})

export const { setFilter, resetFilters } = filtersSlice.actions
export default filtersSlice.reducer