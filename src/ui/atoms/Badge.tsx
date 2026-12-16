import type { HTMLAttributes } from 'react'
import { cx } from '../utils/cx'

export type BadgeVariant = 'neutral' | 'primary' | 'accent' | 'success' | 'danger'
export type BadgeSize = 'sm' | 'md'

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'className'> {
    variant?: BadgeVariant
    size?: BadgeSize
}

const variants: Record<BadgeVariant, string> = {
    neutral: 'border border-border text-muted',
    primary: 'bg-primary/10 text-primary',
    accent: 'bg-accent/10 text-accent',
    success: 'bg-success/10 text-success',
    danger: 'bg-danger/10 text-danger',
}

const sizes: Record<BadgeSize, string> = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm font-semibold',
}

export default function Badge({ variant = 'neutral', size = 'sm', ...rest }: BadgeProps) {
    return <span className={cx('inline-flex items-center rounded-full', variants[variant], sizes[size])} {...rest} />
}