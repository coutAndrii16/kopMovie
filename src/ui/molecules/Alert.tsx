import type { ReactNode } from 'react'
import { cx } from '../utils/cx'

export type AlertVariant = 'info' | 'danger'

export interface AlertProps {
    variant?: AlertVariant
    children: ReactNode
}

const variants: Record<AlertVariant, string> = {
    info: 'border-border bg-surface2 text-ink',
    danger: 'border-danger bg-danger/10 text-danger',
}

export default function Alert({ variant = 'info', children }: AlertProps) {
    return (
        <div
            role={variant === 'danger' ? 'alert' : 'status'}
            className={cx('rounded-md border px-3 py-2 text-sm', variants[variant])}
        >
            {children}
        </div>
    )
}