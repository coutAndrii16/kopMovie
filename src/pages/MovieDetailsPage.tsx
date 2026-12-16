import { useParams } from 'react-router'
import { Alert, Spinner, Stack, Text } from '../ui'
import BackButton from '../components/BackButton'
import MovieDetailsView from '../components/details/MovieDetailsView'
import NotFoundPage from './NotFoundPage'
import { fetchMovieDetails } from '../api/tmdb'
import { useFetch } from '../hooks/useFetch'

export default function MovieDetailsPage() {
    const { id = '' } = useParams() // id — частина URL, а не глобального стану
    const { data: movie, loading, error } = useFetch(fetchMovieDetails, id)

    if (!loading && !error && movie === null) {
        return <NotFoundPage message={`Фільм з id «${id}» не знайдено`} />
    }

    return (
        <Stack gap={4}>
            <div>
                <BackButton label="← Назад до каталогу" />
            </div>
            {error ? (
                <Alert variant="danger">Помилка запиту: {error}</Alert>
            ) : !movie ? (
                <Stack direction="row" align="center" gap={2}>
                    <Spinner size="sm" />
                    <Text tone="muted">Завантаження…</Text>
                </Stack>
            ) : (
                <MovieDetailsView movie={movie} />
            )}
        </Stack>
    )
}