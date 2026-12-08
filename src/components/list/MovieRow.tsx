import { Link } from 'react-router'
import type { Movie } from '../../types/tmdb.ts'

interface MovieRowProps {
    movie: Movie
    genreNames: string[]
    rating: string
}

export default function MovieRow({ movie, genreNames, rating }: MovieRowProps) {
    return (
        <li className="border-t border-border first:border-t-0">
            <Link
                to={`/movie/${movie.id}`}
                className="-mx-2 flex items-center justify-between gap-4 rounded-md px-2 py-3 transition-colors hover:bg-surface2/60"
            >
                <div className="min-w-0">
                    <div className="truncate font-medium">{movie.title}</div>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                        {genreNames.map((name) => (
                            <span key={name} className="rounded-full border border-border px-2 py-0.5 text-xs text-muted">
                                {name}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="ml-auto shrink-0 text-right text-xs text-muted tabular-nums sm:block">
                    <div>{movie.release_date || '—'}</div>
                    <div>популярність {Math.round(movie.popularity)}</div>
                </div>
                <span className="shrink-0 rounded-full bg-gold/10 px-2.5 py-1 text-sm font-semibold text-gold">
                    ★ {rating}
                </span>
            </Link>
        </li>
    )
}