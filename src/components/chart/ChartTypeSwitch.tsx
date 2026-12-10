interface Option<T extends string> {
    value: T
    label: string
}

interface ChartTypeSwitchProps<T extends string> {
    value: T
    options: Option<T>[]
    onChange: (value: T) => void
}

// Універсальний сегмент-перемикач: контрольований (value + onChange).
export default function ChartTypeSwitch<T extends string>({ value, options, onChange }: ChartTypeSwitchProps<T>) {
    return (
        <div role="group" className="flex items-center gap-1.5 text-sm">
            {options.map((o) => (
                <button
                    key={o.value}
                    type="button"
                    aria-pressed={o.value === value}
                    onClick={() => onChange(o.value)}
                    className={`rounded-md border px-2.5 py-1 transition-colors ${
                        o.value === value ? 'border-indigo text-indigo' : 'border-border text-muted hover:text-ink'
                    }`}
                >
                    {o.label}
                </button>
            ))}
        </div>
    )
}