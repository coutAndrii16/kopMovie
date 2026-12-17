import { Badge, Card, Grid, SidebarLayout, Stack, Text } from '../../ui'
import CastList from './CastList'
import FavoriteButton from '../favorites/FavoriteButton'
import { formatMoney, formatRuntime } from '../../utils/format'
import type { MovieDetails } from '../../types/tmdb'

const MAX_CAST = 12

function Fact({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <Text as="dt" variant="caption" tone="muted">
                {label}
            </Text>
            <Text as="dd" variant="value">
                {value}
            </Text>
        </div>
    )
}

// Суто презентаційний: отримує готовий фільм.
export default function MovieDetailsView({ movie }: { movie: MovieDetails }) {
    const info = (
        <Stack gap={3}>
            <Stack direction="row" justify="between" align="start" gap={3}>
                <Text variant="title">{movie.title}</Text>
                <FavoriteButton movieId={movie.id} />
            </Stack>
            {movie.tagline && (
                <Text tone="muted" italic>
                    {movie.tagline}
                </Text>
            )}
            <Stack direction="row" wrap gap={1.5}>
                {movie.genres.map((g) => (
                    <Badge key={g.id}>{g.name}</Badge>
                ))}
            </Stack>
            <Text>{movie.overview || 'Опис відсутній.'}</Text>
            <Grid as="dl" cols={3} gap={4}>
                <Fact label="Рейтинг" value={`★ ${movie.vote_average.toFixed(1)} (${movie.vote_count})`} />
                <Fact label="Дата виходу" value={movie.release_date || '—'} />
                <Fact label="Тривалість" value={formatRuntime(movie.runtime)} />
                <Fact label="Бюджет" value={formatMoney(movie.budget)} />
                <Fact label="Збори" value={formatMoney(movie.revenue)} />
                <Fact label="Статус" value={movie.status} />
            </Grid>
        </Stack>
    )

    return (
        <Card as="article">
            <Stack gap={8}>
                {movie.poster_path ? (
                    <SidebarLayout
                        sidebar={
                            <img
                                src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
                                alt={movie.title}
                                className="w-full rounded-lg"
                            />
                        }
                    >
                        {info}
                    </SidebarLayout>
                ) : (
                    info
                )}
                <Stack gap={3}>
                    <Text variant="heading">Акторський склад</Text>
                    <CastList cast={movie.credits.cast.slice(0, MAX_CAST)} />
                </Stack>
            </Stack>
        </Card>
    )
}