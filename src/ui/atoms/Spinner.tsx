import { cx } from '../utils/cx'

export type SpinnerSize = 'sm' | 'md' | 'lg'

export interface SpinnerProps {
    size?: SpinnerSize
    label?: string
}

const sizes: Record<SpinnerSize, string> = { sm: 'h-4 w-4', md: 'h-6 w-6', lg: 'h-8 w-8' }

export default function Spinner({ size = 'md', label = 'Завантаження' }: SpinnerProps) {
    return (
        <span
            role="status"
            aria-label={label}
            className={cx('inline-block animate-spin rounded-full border-2 border-border border-t-primary', sizes[size])}
        />
    )
}