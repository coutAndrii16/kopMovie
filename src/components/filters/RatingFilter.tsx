import { FormField, Slider, Text } from '../../ui'

interface RatingFilterProps {
    value: number
    onChange: (value: number) => void
}

export default function RatingFilter({ value, onChange }: RatingFilterProps) {
    return (
        <FormField
            label={
                <>
                    Мінімальний рейтинг:{' '}
                    <Text as="span" variant="value">
                        {value.toFixed(1)}
                    </Text>
                </>
            }
        >
            <Slider min={0} max={9} step={0.5} value={value} onChange={onChange} />
        </FormField>
    )
}