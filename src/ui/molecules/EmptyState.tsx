import type { ReactNode } from 'react'
import Stack from '../layout/Stack'
import Card from '../atoms/Card'
import Text from '../atoms/Text'

export interface EmptyStateProps {
    title: string
    description?: string
    /** Дія для користувача, зазвичай кнопка. */
    action?: ReactNode
}

export default function EmptyState({ title, description, action }: EmptyStateProps) {
    return (
        <Card padding="lg">
            <Stack align="center" gap={2}>
                <Text variant="heading">{title}</Text>
                {description && <Text tone="muted">{description}</Text>}
                {action}
            </Stack>
        </Card>
    )
}