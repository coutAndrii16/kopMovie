import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import Pagination from './Pagination'

const meta: Meta<typeof Pagination> = { title: 'Molecules/Pagination', component: Pagination, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Pagination>

function Demo({ disabled }: { disabled?: boolean }) {
    const [page, setPage] = useState(2)
    return <Pagination page={page} totalPages={5} onChange={setPage} disabled={disabled} />
}

export const Controlled: Story = { render: () => <Demo /> }
export const Disabled: Story = { render: () => <Demo disabled /> }