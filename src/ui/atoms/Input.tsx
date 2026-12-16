import type { InputHTMLAttributes } from 'react'
import { cx } from '../utils/cx'
import { fieldBorder, fieldClass } from '../utils/fieldStyles'

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
    invalid?: boolean
}

export default function Input({ invalid, type = 'text', ...rest }: InputProps) {
    return (
        <input
            type={type}
            aria-invalid={invalid || undefined}
            className={cx(fieldClass, 'w-full', fieldBorder(invalid))}
            {...rest}
        />
    )
}