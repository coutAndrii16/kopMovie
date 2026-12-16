import type { HTMLAttributes } from 'react'
import { cx } from '../utils/cx'
import { gapClass, type Gap } from '../utils/spacing'

const aligns = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
    baseline: 'items-baseline',
} as const

const justifies = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
} as const

export interface StackProps extends Omit<HTMLAttributes<HTMLElement>, 'className'> {
    as?: 'div' | 'section' | 'header' | 'aside' | 'nav' | 'ul' | 'form' | 'label'
    direction?: 'row' | 'column'
    gap?: Gap
    align?: keyof typeof aligns
    justify?: keyof typeof justifies
    wrap?: boolean
}

// Flex-розкладка зі значеннями лише з токенів.
export default function Stack({
                                  as: Tag = 'div',
                                  direction = 'column',
                                  gap = 0,
                                  align,
                                  justify,
                                  wrap,
                                  ...rest
                              }: StackProps) {
    return (
        <Tag
            className={cx(
            'flex',
            direction === 'row' ? 'flex-row' : 'flex-col',
            gapClass[gap],
        align && aligns[align],
        justify && justifies[justify],
        wrap && 'flex-wrap',
    )}
    {...rest}
    />
)
}