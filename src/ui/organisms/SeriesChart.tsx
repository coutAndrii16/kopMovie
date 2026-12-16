import {
    Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import { chartTokens } from '../tokens/tokens'

export type SeriesChartType = 'bar' | 'line' | 'area'

export interface ChartPoint {
    label: string
    value: number
}

export interface SeriesChartProps {
    data: ChartPoint[]
    /** Тип графіка задається ззовні: перемикання не потребує зміни даних. */
    type: SeriesChartType
    /** Назва серії в тултіпі. */
    valueLabel: string
    formatLabel?: (label: string) => string
}

const t = chartTokens

// Універсальний графік однієї серії; кольори й розміри лише з токенів.
export default function SeriesChart({ data, type, valueLabel, formatLabel }: SeriesChartProps) {
    // Осі й тултип спільні для всіх типів; відрізняється лише серія.
    const common = [
        <CartesianGrid key="grid" stroke={t.grid} strokeDasharray="3 3" vertical={false} />,
        <XAxis key="x" dataKey="label" tick={{ fill: t.axis }} stroke={t.grid} />,
        <YAxis key="y" width={t.yAxisWidth} allowDecimals={false} tick={{ fill: t.axis }} stroke={t.grid} />,
        <Tooltip
            key="tip"
            cursor={{ fill: t.tooltip.background, stroke: t.grid }}
            contentStyle={t.tooltip}
            labelStyle={{ color: t.text }}
            itemStyle={{ color: t.text }}
            labelFormatter={(label) => (formatLabel ? formatLabel(String(label)) : label)}
        />,
    ]

    return (
        <div className="h-chart [&_.recharts-cartesian-axis-tick-value]:text-xs">
            <ResponsiveContainer width="100%" height="100%">
                {type === 'bar' ? (
                    <BarChart data={data} margin={t.margin}>
                        {common}
                        <Bar dataKey="value" name={valueLabel} fill={t.series} />
                    </BarChart>
                ) : type === 'line' ? (
                    <LineChart data={data} margin={t.margin}>
                        {common}
                        <Line type="monotone" dataKey="value" name={valueLabel} stroke={t.series} strokeWidth={2} />
                    </LineChart>
                ) : (
                    <AreaChart data={data} margin={t.margin}>
                        {common}
                        <Area
                            type="monotone"
                            dataKey="value"
                            name={valueLabel}
                            stroke={t.series}
                            fill={t.series}
                            fillOpacity={t.areaOpacity}
                        />
                    </AreaChart>
                )}
            </ResponsiveContainer>
        </div>
    )
}