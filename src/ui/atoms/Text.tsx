import type { ElementType, HTMLAttributes } from 'react'
import { cx } from '../utils/cx'

export type TextVariant = 'title' | 'heading' | 'subheading' | 'body' | 'value' | 'caption' | 'stat'
export type TextTone = 'default' | 'muted' | 'primary' | 'accent' | 'danger'

export interface TextProps extends Omit<HTMLAttributes<HTMLElement>, 'className'> {
    variant?: TextVariant
    tone?: TextTone
    /** HTML-тег; за замовчуванням залежить від variant. */
    as?: ElementType
    italic?: boolean
    truncate?: boolean
}

const variants: Record<TextVariant, string> = {
    title: 'text-2xl font-extrabold',
    heading: 'text-lg font-bold',
    subheading: 'text-sm font-semibold',
    body: 'text-sm',
    value: 'text-sm font-medium tabular-nums',
    caption: 'text-xs',
    stat: 'text-2xl font-bold tabular-nums',
}

const defaultTag: Record<TextVariant, ElementType> = {
    title: 'h1',
    heading: 'h2',
    subheading: 'h3',
    body: 'p',
    value: 'p',
    caption: 'p',
    stat: 'p',
}

const tones: Record<TextTone, string> = {
    default: 'text-ink',
    muted: 'text-muted',
    primary: 'text-primary',
    accent: 'text-accent',
    danger: 'text-danger',
}

export default function Text({ variant = 'body', tone = 'default', as, italic, truncate, ...rest }: TextProps) {
    const Tag = as ?? defaultTag[variant]
    return <Tag className={cx(variants[variant], tones[tone], italic && 'italic', truncate && 'truncate')} {...rest} />
}