import { Select } from '../../ui'
import type { Genre } from '../../types/tmdb.ts'

interface GenreFilterProps {
    genres: Genre[]
    value: number | null
    onChange: (genreId: number | null) => void
    disabled?: boolean
}

export default function GenreFilter({ genres, value, onChange, disabled = false }: GenreFilterProps) {
    return (
        <Select
            aria-label="Жанр"
            value={value ?? 'all'}
            disabled={disabled}
            onChange={(e) => onChange(e.target.value === 'all' ? null : Number(e.target.value))}
        >
            <option value="all">Усі жанри</option>
            {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                    {genre.name}
                </option>
            ))}
        </Select>
    )
}