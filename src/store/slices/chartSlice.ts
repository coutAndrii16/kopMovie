import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { persisted } from '../persist'
import type { ChartType } from '../../types/chart'

const initialState: ChartType = persisted.chart ?? 'bar'

const chartSlice = createSlice({
    name: 'chart',
    initialState,
    reducers: {
        setChartType: (_type, action: PayloadAction<ChartType>) => action.payload,
    },
})

export const { setChartType } = chartSlice.actions
export default chartSlice.reducer