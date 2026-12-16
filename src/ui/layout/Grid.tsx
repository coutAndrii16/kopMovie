import type { HTMLAttributes } from 'react'
import { cx } from '../utils/cx'
import { gapClass, type Gap } from '../utils/spacing'

const columns = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 sm:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4',
} as const

export interface GridProps extends Omit<HTMLAttributes<HTMLElement>, 'className'> {
    as?: 'div' | 'ul' | 'dl'
    /** Максимальна кількість колонок; на вужчих екранах їх менше. */
    cols?: keyof typeof columns
    gap?: Gap
}

export default function Grid({ as: Tag = 'div', cols = 2, gap = 4, ...rest }: GridProps) {
    return <Tag className={cx('grid', columns[cols], gapClass[gap])} {...rest} />
}