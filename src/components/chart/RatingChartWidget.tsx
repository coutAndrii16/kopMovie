import { useMemo } from 'react'
import { ChartCard, SegmentedControl, SeriesChart, Text } from '../../ui'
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

// Connected-компонент: читає тип графіка селектором, змінює через dispatch.
// Вибірка приходить з каталогу, тому графік реагує на ті самі фільтри, що й таблиця.
export default function RatingChartWidget({ movies }: { movies: Movie[] }) {
    const chartType = useAppSelector((s) => s.chart)
    const dispatch = useAppDispatch()
    const points = useMemo(
        () => ratingDistribution(movies).map((b) => ({ label: b.range, value: b.count })),
        [movies],
    )
    const hasData = points.some((p) => p.value > 0)

    return (
        <ChartCard
            title="Розподіл оцінок"
            description="фільми поточної вибірки на сторінці"
            actions={
                <SegmentedControl
                    label="Тип графіка"
                    value={chartType}
                    options={options}
                    onChange={(t) => dispatch(setChartType(t))}
                />
            }
        >
            {hasData ? (
                <SeriesChart data={points} type={chartType} valueLabel="Фільмів" formatLabel={(l) => `Оцінка ${l}`} />
            ) : (
                <Text tone="muted">Немає даних для графіка.</Text>
            )}
        </ChartCard>
    )
}