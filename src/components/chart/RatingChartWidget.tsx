import { useMemo } from 'react'
import RatingChart from './RatingChart'
import ChartTypeSwitch from './ChartTypeSwitch'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { setChartType } from '../../store/slices/chartSlice'
import { ratingDistribution } from '../../utils/chartData'
import type { ChartType } from '../../types/chart'
import type { Movie } from '../../types/tmdb'

const options: { value: ChartType; label: string }[] = [
    { value: 'bar', label: 'Стовпчики' },
    { value: 'line', label: 'Лінія' },
    { value: 'area', label: 'Область' },
]

// Connected-компонент: тип графіка читає селектором і змінює через dispatch; вибірка приходить з каталогу,
// тому графік реагує на ті самі фільтри, що й список.
export default function RatingChartWidget({ movies }: { movies: Movie[] }) {
    const chartType = useAppSelector((s) => s.chart)
    const dispatch = useAppDispatch()
    const data = useMemo(() => ratingDistribution(movies), [movies])
    const hasData = data.some((b) => b.count > 0)

    return (
        <section className="rounded-xl border border-border bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-sm font-semibold">Розподіл оцінок</h2>
                    <p className="text-xs text-muted">фільми поточної вибірки на сторінці</p>
                </div>
                <ChartTypeSwitch value={chartType} options={options} onChange={(t) => dispatch(setChartType(t))} />
            </div>
            <div className="mt-4">
                {hasData ? (
                    <RatingChart data={data} type={chartType} />
                ) : (
                    <p className="py-10 text-center text-sm text-muted">Немає даних для графіка.</p>
                )}
            </div>
        </section>
    )
}