import type { Meta, StoryObj } from '@storybook/react-vite'
import Text from '../atoms/Text'
import Button from '../atoms/Button'
import ChartCard from './ChartCard'

const meta: Meta<typeof ChartCard> = {
    title: 'Organisms/ChartCard',
    component: ChartCard,
    tags: ['autodocs'],
    parameters: { layout: 'padded' },
    args: {
        title: 'Розподіл оцінок',
        description: 'фільми поточної вибірки',
        actions: <Button size="sm">Дія</Button>,
        children: <Text tone="muted">Тут розміщується графік.</Text>,
    },
}
export default meta
type Story = StoryObj<typeof ChartCard>

export const Default: Story = {}