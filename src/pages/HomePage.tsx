import { useState } from 'react'
import { Card, KpiBar, SidebarLayout, Stack, SwitchField, type KpiItem } from '../ui'
import Counter from '../components/Counter'
import MovieCatalog from '../components/MovieCatalog'
import RatingChartWidget from '../components/chart/RatingChartWidget'
import { fetchGenres } from '../api/tmdb'
import { useFetch } from '../hooks/useFetch'
import { useMovieCatalog } from '../hooks/useMovieCatalog'
import { computeKpi } from '../utils/kpi'

export default function HomePage() {
    const genresState = useFetch(fetchGenres, undefined)
    const catalog = useMovieCatalog()
    const [ratingAsPercent, setRatingAsPercent] = useState(false)

    const genres = genresState.data?.genres ?? []
    const kpi = computeKpi(catalog.movies)
    const pageNote = 'на поточній сторінці'

    const kpiItems: KpiItem[] = [
        {
            id: 'found',
            label: 'Знайдено',
            value: catalog.ready ? catalog.found : '…',
            hint: catalog.foundOnPageOnly ? pageNote : 'усього за вибіркою',
        },
        {
            id: 'top',
            label: 'Топ-рейтинг',
            value: kpi.topRated?.title ?? '—',
            hint: kpi.topRated ? `${kpi.topRated.vote_average.toFixed(1)} / 10` : undefined,
            tone: 'accent',
        },
        { id: 'avg', label: 'Середня оцінка', value: kpi.avgRating?.toFixed(1) ?? '—', hint: pageNote },
        {
            id: 'pop',
            label: 'Середня популярність',
            value: kpi.avgPopularity !== null ? Math.round(kpi.avgPopularity) : '—',
            hint: pageNote,
            tone: 'primary',
        },
    ]

    return (
        <Stack gap={4}>
            <KpiBar items={kpiItems} />
            <RatingChartWidget movies={catalog.movies} />
            <SidebarLayout
                sidebar={
                    <Card as="aside">
                        <Stack gap={6}>
                            <Counter label="У списку «Переглянути пізніше»" initial={0} step={1} />
                            <SwitchField
                                label="Одиниця рейтингу"
                                checked={ratingAsPercent}
                                onChange={setRatingAsPercent}
                                offLabel="TMDB (0–10)"
                                onLabel="Відсоток глядачів"
                            />
                        </Stack>
                    </Card>
                }
            >
                <Card>
                    <MovieCatalog catalog={catalog} genres={genres} ratingAsPercent={ratingAsPercent} />
                </Card>
            </SidebarLayout>
        </Stack>
    )
}