import { useState } from 'react'
import { Button, IconButton, Stack, Text } from '../ui'

interface CounterProps {
    label: string
    initial?: number
    step?: number
}

export default function Counter({ label, initial = 0, step = 1 }: CounterProps) {
    const [count, setCount] = useState<number>(initial)

    return (
        <Stack gap={2}>
            <Text tone="muted">{label}</Text>
            <Stack direction="row" align="center" gap={3}>
                <IconButton label="Зменшити" onClick={() => setCount((c) => c - step)}>
                    −
                </IconButton>
                <Text as="span" variant="stat">
                    {count}
                </Text>
                <IconButton label="Збільшити" onClick={() => setCount((c) => c + step)}>
                    +
                </IconButton>
                <Button variant="ghost" size="sm" onClick={() => setCount(initial)}>
                    Скинути
                </Button>
            </Stack>
        </Stack>
    )
}