import type { ButtonHTMLAttributes } from 'react'
import { cx } from '../utils/cx'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md'

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
    variant?: ButtonVariant
    size?: ButtonSize
}

const base =
    'inline-flex items-center justify-center gap-2 rounded-md border font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-disabled'

const variants: Record<ButtonVariant, string> = {
    primary: 'border-primary bg-primary text-on-primary enabled:hover:bg-primary/90',
    secondary: 'border-border bg-transparent text-ink enabled:hover:border-primary enabled:hover:text-primary',
    ghost: 'border-transparent bg-transparent text-muted enabled:hover:text-ink',
    danger: 'border-danger bg-danger text-on-danger enabled:hover:bg-danger/90',
}

const sizes: Record<ButtonSize, string> = { sm: 'px-2.5 py-1 text-sm', md: 'px-4 py-2 text-sm' }

export default function Button({ variant = 'secondary', size = 'md', type = 'button', ...rest }: ButtonProps) {
    return <button type={type} className={cx(base, variants[variant], sizes[size])} {...rest} />
}