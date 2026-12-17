import type { ButtonHTMLAttributes } from 'react'
import { cx } from '../utils/cx'

export interface SwitchProps
    extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'onChange' | 'role' | 'aria-checked' | 'type'> {
    checked: boolean
    onCheckedChange: (checked: boolean) => void
}

export default function Switch({ checked, onCheckedChange, ...rest }: SwitchProps) {
    return (
        <button
            {...rest}
            type="button"
            role="switch"
            aria-checked={checked}
            onClick={() => onCheckedChange(!checked)}
            className={cx(
                'relative h-5 w-9 shrink-0 rounded-full border border-border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-disabled',
                checked ? 'bg-primary' : 'bg-surface2',
            )}
        >
            <span
                className={cx(
                    'absolute left-0.5 top-0.5 h-3.5 w-3.5 rounded-full transition-transform',
                    checked ? 'translate-x-4 bg-on-primary' : 'translate-x-0 bg-muted',
                )}
            />
        </button>
    )
}