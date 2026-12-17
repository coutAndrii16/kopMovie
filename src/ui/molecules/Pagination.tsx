import Stack from '../layout/Stack'
import Button from '../atoms/Button'
import Text from '../atoms/Text'

export interface PaginationProps {
    page: number
    totalPages: number
    onChange: (page: number) => void
    disabled?: boolean
    prevLabel?: string
    nextLabel?: string
    pageLabel?: (page: number, totalPages: number) => string
}

export default function Pagination({
                                       page,
                                       totalPages,
                                       onChange,
                                       disabled = false,
                                       prevLabel = 'Назад',
                                       nextLabel = 'Далі',
                                       pageLabel = (p, t) => `Сторінка ${p} з ${t}`,
                                   }: PaginationProps) {
    return (
        <Stack direction="row" justify="between" align="center">
            <Button disabled={disabled || page <= 1} onClick={() => onChange(page - 1)}>
                {prevLabel}
            </Button>
            <Text variant="value" tone="muted">
                {pageLabel(page, totalPages)}
            </Text>
            <Button disabled={disabled || page >= totalPages} onClick={() => onChange(page + 1)}>
                {nextLabel}
            </Button>
        </Stack>
    )
}