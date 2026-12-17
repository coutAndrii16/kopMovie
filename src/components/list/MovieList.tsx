import { useMemo } from 'react'
import { useNavigate } from 'react-router'
import { Badge, DataTable, Stack, Text, type Column } from '../../ui'
import FavoriteButton from '../favorites/FavoriteButton'
import { formatRating } from '../../utils/rating.ts'
import type { Movie, Genre } from '../../types/tmdb.ts'

interface MovieListProps {
    movies: Movie[]
    genres: Genre[]
    ratingAsPercent: boolean
}

// Приймає вже відфільтрований масив і лише описує колонки таблиці; клік по рядку веде на деталі.
export default function MovieList({ movies, genres, ratingAsPercent }: MovieListProps) {
    const navigate = useNavigate()
    const genreById = useMemo(() => new Map(genres.map((g) => [g.id, g.name])), [genres])

    const columns = useMemo<Column<Movie>[]>(
        () => [
            {
                key: 'title',
                header: 'Фільм',
                render: (m) => (
                    <Stack gap={1}>
                        <Text variant="subheading" as="p">
                            {m.title}
                        </Text>
                        <Stack direction="row" wrap gap={1.5}>
                            {m.genre_ids.map((id) => (
                                <Badge key={id}>{genreById.get(id) ?? '—'}</Badge>
                            ))}
                        </Stack>
                    </Stack>
                ),
            },
            {
                key: 'date',
                header: 'Дата',
                hideOnMobile: true,
                render: (m) => (
                    <Text variant="value" tone="muted">
                        {m.release_date || '—'}
                    </Text>
                ),
            },
            {
                key: 'popularity',
                header: 'Популярність',
                hideOnMobile: true,
                render: (m) => (
                    <Text variant="value" tone="muted">
                        {Math.round(m.popularity)}
                    </Text>
                ),
            },
            {
                key: 'rating',
                header: 'Рейтинг',
                align: 'right',
                render: (m) => (
                    <Badge variant="accent" size="md">
                        ★ {formatRating(m.vote_average, ratingAsPercent)}
                    </Badge>
                ),
            },
            {
                key: 'favorite',
                header: <span className="sr-only">Обране</span>,
                align: 'right',
                render: (m) => <FavoriteButton movieId={m.id} />,
            },
        ],
        [genreById, ratingAsPercent],
    )

    return (
        <DataTable
            caption="Каталог фільмів"
            columns={columns}
            rows={movies}
            getRowKey={(m) => m.id}
            onRowClick={(m) => navigate(`/movie/${m.id}`)}
            emptyMessage="Нічого не знайдено."
        />
    )
}