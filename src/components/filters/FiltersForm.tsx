import { FilterBar, Input } from '../../ui'
import GenreFilter from './GenreFilter'
import YearFilter from './YearFilter'
import RatingFilter from './RatingFilter'
import type { Genre } from '../../types/tmdb'
import type { FilterValues } from '../../types/filters'

interface FiltersFormProps {
    values: FilterValues
    genres: Genre[]
    searching: boolean
    canReset: boolean
    onFieldChange: <K extends keyof FilterValues>(field: K, value: FilterValues[K]) => void
    onReset: () => void
}

// Презентаційна форма: усі поля контрольовані, розкладку дає FilterBar з дизайн-системи.
export default function FiltersForm({ values, genres, searching, canReset, onFieldChange, onReset }: FiltersFormProps) {
    return (
        <FilterBar
            search={
                <Input
                    type="search"
                    aria-label="Пошук за назвою"
                    placeholder="Пошук за назвою"
                    value={values.search}
                    onChange={(e) => onFieldChange('search', e.target.value)}
                />
            }
            secondary={<RatingFilter value={values.minRating} onChange={(v) => onFieldChange('minRating', v)} />}
            canReset={canReset}
            onReset={onReset}
            resetLabel="Скинути фільтри"
            note={
                searching
                    ? 'Під час пошуку за назвою жанр і рейтинг застосовуються до поточної сторінки результатів (обмеження TMDB).'
                    : undefined
            }
        >
            <YearFilter value={values.year} onChange={(v) => onFieldChange('year', v)} />
            <GenreFilter genres={genres} value={values.genreId} onChange={(v) => onFieldChange('genreId', v)} />
        </FilterBar>
    )
}