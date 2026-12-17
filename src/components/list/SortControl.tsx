import { Button, Stack, Text } from '../../ui'
import type { SortField, SortDirection } from '../../hooks/useSortedMovies'

const options: { field: SortField; label: string }[] = [
    { field: 'title', label: 'Назва' },
    { field: 'release_date', label: 'Дата' },
    { field: 'vote_average', label: 'Рейтинг' },
    { field: 'popularity', label: 'Популярність' },
]

interface SortControlProps {
    field: SortField | null
    direction: SortDirection
    onToggle: (field: SortField) => void
}

export default function SortControl({ field, direction, onToggle }: SortControlProps) {
    return (
        <Stack direction="row" wrap align="center" gap={1.5}>
            <Text tone="muted">Сортувати:</Text>
            {options.map((o) => {
                const active = field === o.field
                return (
                    <Button
                        key={o.field}
                        size="sm"
                        variant={active ? 'primary' : 'secondary'}
                        onClick={() => onToggle(o.field)}
                    >
                        {o.label}
                        {active && (direction === 'asc' ? ' ↑' : ' ↓')}
                    </Button>
                )
            })}
        </Stack>
    )
}