import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { ChartType } from '../../types/chart'

const chartSlice = createSlice({
    name: 'chart',
    initialState: 'bar' as ChartType,
    reducers: {
        setChartType: (_type, action: PayloadAction<ChartType>) => action.payload,
    },
})

export const { setChartType } = chartSlice.actions
export default chartSlice.reducer