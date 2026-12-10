import {
    Area, AreaChart, Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import type { RatingBucket } from '../../utils/chartData'
import type { ChartType } from '../../types/chart'

interface RatingChartProps {
    data: RatingBucket[]
    type: ChartType
}

const ACCENT = 'rgb(var(--c-indigo))'
const MUTED = 'rgb(var(--c-muted))'
const GRID = 'rgb(var(--c-border))'
const margin = { top: 8, right: 8, bottom: 0, left: -16 }

// Спільні осі й тултип для всіх типів; різниться лише серія.
const shared = [
    <CartesianGrid key="grid" stroke={GRID} strokeDasharray="3 3" vertical={false} />,
    <XAxis key="x" dataKey="range" tick={{ fill: MUTED, fontSize: 12 }} stroke={GRID} />,
    <YAxis key="y" allowDecimals={false} tick={{ fill: MUTED, fontSize: 12 }} stroke={GRID} />,
    <Tooltip
        key="tip"
        cursor={{ fill: 'rgb(var(--c-surface2) / 0.6)', stroke: GRID }}
        contentStyle={{
            background: 'rgb(var(--c-surface2))',
            border: '1px solid rgb(var(--c-border))',
            borderRadius: 8,
            fontSize: 12,
        }}
        labelStyle={{ color: 'rgb(var(--c-ink))' }}
        itemStyle={{ color: 'rgb(var(--c-ink))' }}
        labelFormatter={(label) => `Оцінка ${label}`}
    />,
]

// Суто презентаційний: тип графіка приходить через props.
export default function RatingChart({ data, type }: RatingChartProps) {
    return (
        <ResponsiveContainer width="100%" height={240}>
            {type === 'bar' ? (
                <BarChart data={data} margin={margin}>
                    {shared}
                    <Bar dataKey="count" name="Фільмів" fill={ACCENT} radius={[4, 4, 0, 0]} />
                </BarChart>
            ) : type === 'line' ? (
                <LineChart data={data} margin={margin}>
                    {shared}
                    <Line type="monotone" dataKey="count" name="Фільмів" stroke={ACCENT} strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
            ) : (
                <AreaChart data={data} margin={margin}>
                    {shared}
                    <Area type="monotone" dataKey="count" name="Фільмів" stroke={ACCENT} fill={ACCENT} fillOpacity={0.2} />
                </AreaChart>
            )}
        </ResponsiveContainer>
    )
}