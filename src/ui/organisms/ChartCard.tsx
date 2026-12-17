import type { ReactNode } from 'react'
import Stack from '../layout/Stack'
import Card from '../atoms/Card'
import Text from '../atoms/Text'

export interface ChartCardProps {
    title: string
    description?: string
    /** Елементи керування в шапці (напр. перемикач типу графіка). */
    actions?: ReactNode
    children: ReactNode
}

export default function ChartCard({ title, description, actions, children }: ChartCardProps) {
    return (
        <Card as="section">
            <Stack gap={4}>
                <Stack direction="row" justify="between" align="center" wrap gap={3}>
                    <div>
                        <Text variant="subheading">{title}</Text>
                        {description && (
                            <Text variant="caption" tone="muted">
                                {description}
                            </Text>
                        )}
                    </div>
                    {actions}
                </Stack>
                {children}
            </Stack>
        </Card>
    )
}