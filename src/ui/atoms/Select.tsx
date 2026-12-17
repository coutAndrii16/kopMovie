import type { SelectHTMLAttributes } from 'react'
import { cx } from '../utils/cx'
import { fieldBorder, fieldClass } from '../utils/fieldStyles'

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'className'> {
    invalid?: boolean
}

// Опції передаються як <option> у children.
export default function Select({ invalid, ...rest }: SelectProps) {
    return <select aria-invalid={invalid || undefined} className={cx(fieldClass, fieldBorder(invalid))} {...rest} />
}