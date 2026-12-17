import type { InputHTMLAttributes } from 'react'

export interface SliderProps
    extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'type' | 'value' | 'onChange'> {
    value: number
    onChange: (value: number) => void
}

// Контрольований повзунок: значення приходить ззовні, зміна повертається числом.
export default function Slider({ value, onChange, ...rest }: SliderProps) {
    return (
        <input
            type="range"
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-slider accent-primary disabled:opacity-disabled"
            {...rest}
        />
    )
}