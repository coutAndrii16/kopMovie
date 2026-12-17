import Stack from '../layout/Stack'
import Button from '../atoms/Button'

export interface SegmentedOption<T extends string> {
    value: T
    label: string
}

export interface SegmentedControlProps<T extends string> {
    value: T
    options: SegmentedOption<T>[]
    onChange: (value: T) => void
    /** Доступна назва групи. */
    label: string
}

// Контрольований перемикач одного значення з кількох.
export default function SegmentedControl<T extends string>({ value, options, onChange, label }: SegmentedControlProps<T>) {
    return (
        <Stack direction="row" gap={1.5} role="group" aria-label={label}>
            {options.map((o) => (
                <Button
                    key={o.value}
                    size="sm"
                    variant={o.value === value ? 'primary' : 'secondary'}
                    aria-pressed={o.value === value}
                    onClick={() => onChange(o.value)}
                >
                    {o.label}
                </Button>
            ))}
        </Stack>
    )
}