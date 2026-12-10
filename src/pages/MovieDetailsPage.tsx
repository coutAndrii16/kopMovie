import { useParams } from 'react-router'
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
        <div>
            <BackButton label="Назад до каталогу" />
            {error ? (
                <p className="py-6 text-sm">Помилка запиту: {error}</p>
            ) : !movie ? (
                <p className="py-6 text-sm text-muted">Завантаження…</p>
            ) : (
                <MovieDetailsView movie={movie} />
            )}
        </div>
    )
}