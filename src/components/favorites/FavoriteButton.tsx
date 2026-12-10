import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { toggleFavorite } from '../../store/slices/favoritesSlice'
import { selectIsFavorite } from '../../store/selectors'

export default function FavoriteButton({ movieId }: { movieId: number }) {
    const isFavorite = useAppSelector(selectIsFavorite(movieId))
    const dispatch = useAppDispatch()

    return (
        <button
            type="button"
            aria-pressed={isFavorite}
            aria-label={isFavorite ? 'Прибрати з обраного' : 'Додати в обране'}
            onClick={() => dispatch(toggleFavorite(movieId))}
            className={`shrink-0 rounded-full p-1.5 text-lg leading-none transition-colors ${
                isFavorite ? 'text-gold' : 'text-muted hover:text-ink'
            }`}
        >
            {isFavorite ? '♥' : '♡'}
        </button>
    )
}