import { Select } from '../../ui'

interface YearFilterProps {
    value: number | null
    onChange: (year: number | null) => void
}

const currentYear = new Date().getFullYear()
const years = Array.from({ length: currentYear - 1979 }, (_, i) => currentYear - i)

export default function YearFilter({ value, onChange }: YearFilterProps) {
    return (
        <Select
            aria-label="Рік випуску"
            value={value ?? ''}
            onChange={(e) => onChange(e.target.value === '' ? null : Number(e.target.value))}
        >
            <option value="">Будь-який рік</option>
            {years.map((y) => (
                <option key={y} value={y}>
                    {y}
                </option>
            ))}
        </Select>
    )
}