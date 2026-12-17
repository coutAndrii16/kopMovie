import type { ReactNode } from 'react'
import Stack from '../layout/Stack'
import Text from '../atoms/Text'

export interface FormFieldProps {
    label: ReactNode
    hint?: ReactNode
    /** Сам елемент керування (Input, Select, Slider...). */
    children: ReactNode
}

export default function FormField({ label, hint, children }: FormFieldProps) {
    return (
        <Stack as="label" gap={1}>
            <Text as="span" tone="muted">
                {label}
            </Text>
            {children}
            {hint && (
                <Text variant="caption" tone="muted">
                    {hint}
                </Text>
            )}
        </Stack>
    )
}