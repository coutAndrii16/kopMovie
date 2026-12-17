import type { ReactNode } from 'react'
import Stack from '../layout/Stack'
import Button from '../atoms/Button'
import Text from '../atoms/Text'

export interface FilterBarProps {
    /** Поле пошуку: займає всю вільну ширину рядка. */
    search?: ReactNode
    /** Решта полів основного рядка (селекти). */
    children?: ReactNode
    /** Додатковий елемент у нижньому рядку ліворуч (напр. повзунок). */
    secondary?: ReactNode
    canReset: boolean
    onReset: () => void
    resetLabel?: string
    note?: ReactNode
}

// Панель фільтрів: розкладка й кнопка скидання, самі поля передаються ззовні.
export default function FilterBar({
                                      search,
                                      children,
                                      secondary,
                                      canReset,
                                      onReset,
                                      resetLabel = 'Скинути',
                                      note,
                                  }: FilterBarProps) {
    return (
        <Stack as="form" gap={3} onSubmit={(e) => e.preventDefault()}>
            <Stack direction="row" wrap gap={2}>
                {search && <div className="min-w-field flex-1">{search}</div>}
                {children}
            </Stack>
            <Stack direction="row" justify="between" align="end" gap={4}>
                <div>{secondary}</div>
                <Button size="sm" onClick={onReset} disabled={!canReset}>
                    {resetLabel}
                </Button>
            </Stack>
            {note && (
                <Text variant="caption" tone="muted">
                    {note}
                </Text>
            )}
        </Stack>
    )
}