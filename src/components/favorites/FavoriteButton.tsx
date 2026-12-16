import { IconButton } from '../../ui'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { toggleFavorite } from '../../store/slices/favoritesSlice'
import { selectIsFavorite } from '../../store/selectors'

export default function FavoriteButton({ movieId }: { movieId: number }) {
    const isFavorite = useAppSelector(selectIsFavorite(movieId))
    const dispatch = useAppDispatch()

    return (
        <IconButton
            variant="plain"
            label={isFavorite ? 'Прибрати з обраного' : 'Додати в обране'}
            active={isFavorite}
            onClick={() => dispatch(toggleFavorite(movieId))}
        >
            {isFavorite ? '♥' : '♡'}
        </IconButton>
    )
}