import type { CastMember } from '../../types/tmdb'

export default function CastList({ cast }: { cast: CastMember[] }) {
    if (cast.length === 0) return <p className="text-sm text-muted">Інформація про акторів відсутня.</p>

    return (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {cast.map((actor) => (
                <li key={actor.id} className="flex items-center gap-2.5">
                    {actor.profile_path ? (
                        <img
                            src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                            alt={actor.name}
                            loading="lazy"
                            className="h-12 w-12 shrink-0 rounded-full object-cover"
                        />
                    ) : (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface2 text-muted">
                            {actor.name.charAt(0)}
                        </div>
                    )}
                    <div className="min-w-0">
                        <div className="truncate text-sm font-medium">{actor.name}</div>
                        <div className="truncate text-xs text-muted">{actor.character || '—'}</div>
                    </div>
                </li>
            ))}
        </ul>
    )
}