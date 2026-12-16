import type { ButtonHTMLAttributes } from 'react'
import { cx } from '../utils/cx'

export type IconButtonVariant = 'outline' | 'plain'

export interface IconButtonProps
    extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'aria-label' | 'aria-pressed'> {
    /** Обов'язковий доступний опис, бо кнопка містить лише символ. */
    label: string
    variant?: IconButtonVariant
    /** Якщо задано, кнопка стає перемикачем (aria-pressed). */
    active?: boolean
}

const base =
    'inline-flex shrink-0 items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-disabled'

export default function IconButton({ label, variant = 'outline', active, type = 'button', ...rest }: IconButtonProps) {
    const style =
        variant === 'outline'
            ? cx(
                'h-8 w-8 border',
                active
                    ? 'border-primary text-primary'
                    : 'border-border text-ink enabled:hover:border-primary enabled:hover:text-primary',
            )
            : cx('p-1.5 text-lg leading-none', active ? 'text-accent' : 'text-muted enabled:hover:text-ink')

    return <button type={type} aria-label={label} aria-pressed={active} className={cx(base, style)} {...rest} />
}