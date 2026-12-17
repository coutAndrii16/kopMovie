import Stack from '../layout/Stack'
import Text, { type TextTone } from '../atoms/Text'

export type KpiTone = 'default' | 'primary' | 'accent'

export interface KpiCardProps {
    label: string
    value: string | number
    hint?: string
    tone?: KpiTone
}

const tones: Record<KpiTone, TextTone> = { default: 'default', primary: 'primary', accent: 'accent' }

export default function KpiCard({ label, value, hint, tone = 'default' }: KpiCardProps) {
    return (
        <div className="min-w-0 flex-1 px-5 py-4">
            <Stack gap={1}>
                <Text variant="stat" tone={tones[tone]} truncate>
                    {value}
                </Text>
                <Text tone="muted">{label}</Text>
                {hint && (
                    <Text variant="caption" tone="muted">
                        {hint}
                    </Text>
                )}
            </Stack>
        </div>
    )
}