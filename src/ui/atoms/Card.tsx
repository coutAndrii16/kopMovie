import type { HTMLAttributes } from 'react'
import { cx } from '../utils/cx'

export type CardVariant = 'outlined' | 'elevated'
export type CardPadding = 'none' | 'sm' | 'md' | 'lg'

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'className'> {
    as?: 'div' | 'section' | 'article' | 'aside'
    variant?: CardVariant
    padding?: CardPadding
}

const variants: Record<CardVariant, string> = {
    outlined: 'border border-border bg-surface',
    elevated: 'border border-border bg-surface shadow-md',
}

const paddings: Record<CardPadding, string> = { none: '', sm: 'p-3', md: 'p-5', lg: 'p-8' }

export default function Card({ as: Tag = 'div', variant = 'outlined', padding = 'md', ...rest }: CardProps) {
    return <Tag className={cx('rounded-xl', variants[variant], paddings[padding])} {...rest} />
}