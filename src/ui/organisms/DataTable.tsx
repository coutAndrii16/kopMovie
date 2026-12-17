import type { KeyboardEvent, MouseEvent, ReactNode } from 'react'
import { cx } from '../utils/cx'
import Text from '../atoms/Text'

export interface Column<T> {
    key: string
    header: ReactNode
    render: (row: T) => ReactNode
    align?: 'left' | 'right'
    /** Сховати колонку на вузьких екранах. */
    hideOnMobile?: boolean
}

export interface DataTableProps<T> {
    columns: Column<T>[]
    rows: T[]
    getRowKey: (row: T) => string | number
    /** Якщо задано, рядки клікабельні й доступні з клавіатури. */
    onRowClick?: (row: T) => void
    emptyMessage?: ReactNode
    /** Опис таблиці для скрінрідерів. */
    caption?: string
}

const INTERACTIVE = 'a, button, input, select, textarea'
const aligns = { left: 'text-left', right: 'text-right' } as const

// Універсальна таблиця: нічого не знає про вміст рядків, лише колонки з render-функціями.
export default function DataTable<T>({
                                         columns,
                                         rows,
                                         getRowKey,
                                         onRowClick,
                                         emptyMessage = 'Немає даних',
                                         caption,
                                     }: DataTableProps<T>) {
    if (rows.length === 0) {
        return (
            <div className="py-6">
                <Text tone="muted">{emptyMessage}</Text>
            </div>
        )
    }

    const handleClick = (e: MouseEvent<HTMLTableRowElement>, row: T) => {
        // Клік по кнопці чи посиланню всередині рядка не вважається кліком по рядку.
        const inner = (e.target as HTMLElement).closest(INTERACTIVE)
        if (inner && e.currentTarget.contains(inner)) return
        onRowClick?.(row)
    }

    const handleKeyDown = (e: KeyboardEvent<HTMLTableRowElement>, row: T) => {
        if (e.target !== e.currentTarget) return
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onRowClick?.(row)
        }
    }

    const clickable = Boolean(onRowClick)
    const cell = (c: Column<T>) => cx(aligns[c.align ?? 'left'], c.hideOnMobile && 'hidden sm:table-cell')

    return (
        <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
                {caption && <caption className="sr-only">{caption}</caption>}
                <thead>
                <tr className="border-b border-border">
                    {columns.map((c) => (
                        <th key={c.key} scope="col" className={cx('px-3 py-2 text-xs font-medium text-muted', cell(c))}>
                            {c.header}
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {rows.map((row) => (
                    <tr
                        key={getRowKey(row)}
                        tabIndex={clickable ? 0 : undefined}
                        onClick={clickable ? (e) => handleClick(e, row) : undefined}
                        onKeyDown={clickable ? (e) => handleKeyDown(e, row) : undefined}
                        className={cx(
                            'border-b border-border transition-colors last:border-b-0',
                            clickable && 'cursor-pointer hover:bg-surface2 focus-visible:bg-surface2 focus-visible:outline-none',
                        )}
                    >
                        {columns.map((c) => (
                            <td key={c.key} className={cx('px-3 py-3 align-middle', cell(c))}>
                                {c.render(row)}
                            </td>
                        ))}
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    )
}