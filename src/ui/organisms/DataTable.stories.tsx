import type { Meta, StoryObj } from '@storybook/react-vite'
import Badge from '../atoms/Badge'
import DataTable, { type Column } from './DataTable'

interface Row {
    id: number
    title: string
    year: number
    rating: number
}

const rows: Row[] = [
    { id: 1, title: 'Матриця', year: 1999, rating: 8.2 },
    { id: 2, title: 'Початок', year: 2010, rating: 8.4 },
    { id: 3, title: 'Інтерстеллар', year: 2014, rating: 8.5 },
]

const columns: Column<Row>[] = [
    { key: 'title', header: 'Назва', render: (r) => r.title },
    { key: 'year', header: 'Рік', render: (r) => r.year, hideOnMobile: true },
    { key: 'rating', header: 'Рейтинг', align: 'right', render: (r) => <Badge variant="accent">★ {r.rating}</Badge> },
]

const meta: Meta<typeof DataTable<Row>> = {
    title: 'Organisms/DataTable',
    component: DataTable,
    tags: ['autodocs'],
    parameters: { layout: 'padded' },
    args: { columns, rows, getRowKey: (r) => r.id, caption: 'Фільми' },
}
export default meta
type Story = StoryObj<typeof DataTable<Row>>

export const Default: Story = {}
export const Clickable: Story = { args: { onRowClick: (r) => alert(`Відкрити: ${r.title}`) } }
export const Empty: Story = { args: { rows: [], emptyMessage: 'Нічого не знайдено.' } }