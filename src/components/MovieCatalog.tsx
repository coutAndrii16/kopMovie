import FiltersForm from './filters/FiltersForm'
import MovieList from './list/MovieList'
import SortControl from './list/SortControl'
import { Alert, Pagination, Spinner, Stack, Text, cx } from '../ui'
import { useSortedMovies } from '../hooks/useSortedMovies'
import type { MovieCatalogState } from '../hooks/useMovieCatalog'
import type { Genre } from '../types/tmdb'

interface MovieCatalogProps {
    catalog: MovieCatalogState
    genres: Genre[]
    ratingAsPercent: boolean
}

// Презентаційний контейнер: дані й логіка приходять із useMovieCatalog,
// тут лише розкладка форми, сортування, таблиці й пагінації з компонентів дизайн-системи.
export default function MovieCatalog({ catalog: c, genres, ratingAsPercent }: MovieCatalogProps) {
    const { sorted, field, direction, toggleSort } = useSortedMovies(c.movies)

    return (
        <Stack gap={4}>
            <Text tone="muted">Каталог фільмів</Text>

            <FiltersForm
                values={c.form.values}
                genres={genres}
                searching={c.searching}
                canReset={c.form.isDirty}
                onFieldChange={c.form.setField}
                onReset={c.form.reset}
            />

            <SortControl field={field} direction={direction} onToggle={toggleSort} />

            <div className={cx('transition-opacity', c.loading && 'opacity-loading')}>
                {c.error ? (
                    <Alert variant="danger">Помилка запиту: {c.error}</Alert>
                ) : !c.ready ? (
                    <Stack direction="row" align="center" gap={2}>
                        <Spinner size="sm" />
                        <Text tone="muted">Завантаження…</Text>
                    </Stack>
                ) : (
                    <MovieList movies={sorted} genres={genres} ratingAsPercent={ratingAsPercent} />
                )}
            </div>

            <Pagination page={c.page} totalPages={c.totalPages} onChange={c.setPage} disabled={c.loading} />
        </Stack>
    )
}