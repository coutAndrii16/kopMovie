import Stack from '../layout/Stack'
import Switch from '../atoms/Switch'
import Text from '../atoms/Text'

export interface SwitchFieldProps {
    label: string
    checked: boolean
    onChange: (checked: boolean) => void
    offLabel: string
    onLabel: string
}

export default function SwitchField({ label, checked, onChange, offLabel, onLabel }: SwitchFieldProps) {
    return (
        <Stack gap={2}>
            <Text tone="muted">{label}</Text>
            <Stack as="label" direction="row" align="center" gap={2.5}>
                <Switch aria-label={label} checked={checked} onCheckedChange={onChange} />
                <Text as="span">{checked ? onLabel : offLabel}</Text>
            </Stack>
        </Stack>
    )
}