import type { Meta, StoryObj } from '@storybook/react-vite'
import Button from '../atoms/Button'
import EmptyState from './EmptyState'

const meta: Meta<typeof EmptyState> = {
    title: 'Molecules/EmptyState',
    component: EmptyState,
    tags: ['autodocs'],
    args: { title: '404', description: 'Сторінку не знайдено' },
}
export default meta
type Story = StoryObj<typeof EmptyState>

export const Default: Story = {}
export const WithAction: Story = { args: { action: <Button size="sm">На головну</Button> } }