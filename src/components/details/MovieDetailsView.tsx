import CastList from './CastList'
import { formatMoney, formatRuntime } from '../../utils/format'
import FavoriteButton from '../favorites/FavoriteButton'
import type { MovieDetails } from '../../types/tmdb'

const MAX_CAST = 12

function Fact({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <dt className="text-xs text-muted">{label}</dt>
            <dd className="mt-0.5 text-sm font-medium tabular-nums">{value}</dd>
        </div>
    )
}

// Суто презентаційний: отримує готовий фільм.
export default function MovieDetailsView({ movie }: { movie: MovieDetails }) {
    return (
        <article className="rounded-xl border border-border bg-surface p-5">
            <div className="flex flex-col gap-5 sm:flex-row">
                {movie.poster_path && (
                    <img
                        src={`https://image.tmdb.org/t/p/w342${movie.poster_path}`}
                        alt={movie.title}
                        className="w-48 shrink-0 self-start rounded-lg"
                    />
                )}
                <div className="min-w-0">
                    <div className="flex items-start justify-between gap-3">
                        <h1 className="text-2xl font-extrabold">{movie.title}</h1>
                        <FavoriteButton movieId={movie.id} />
                    </div>
                    {movie.tagline && <p className="mt-1 text-sm italic text-muted">{movie.tagline}</p>}

                    <div className="mt-3 flex flex-wrap gap-1.5">
                        {movie.genres.map((g) => (
                            <span key={g.id} className="rounded-full border border-border px-2 py-0.5 text-xs text-muted">
                                {g.name}
                            </span>
                        ))}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed">{movie.overview || 'Опис відсутній.'}</p>

                    <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                        <Fact label="Рейтинг" value={`★ ${movie.vote_average.toFixed(1)} (${movie.vote_count})`} />
                        <Fact label="Дата виходу" value={movie.release_date || '—'} />
                        <Fact label="Тривалість" value={formatRuntime(movie.runtime)} />
                        <Fact label="Бюджет" value={formatMoney(movie.budget)} />
                        <Fact label="Збори" value={formatMoney(movie.revenue)} />
                        <Fact label="Статус" value={movie.status} />
                    </dl>
                </div>
            </div>

            <h2 className="mb-3 mt-8 text-lg font-bold">Акторський склад</h2>
            <CastList cast={movie.credits.cast.slice(0, MAX_CAST)} />
        </article>
    )
}