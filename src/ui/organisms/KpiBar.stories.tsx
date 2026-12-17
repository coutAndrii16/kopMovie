import type { Meta, StoryObj } from '@storybook/react-vite'
import KpiBar from './KpiBar'

const meta: Meta<typeof KpiBar> = {
    title: 'Organisms/KpiBar',
    component: KpiBar,
    tags: ['autodocs'],
    parameters: { layout: 'padded' },
    args: {
        items: [
            { id: 'found', label: 'Знайдено', value: 20001, hint: 'усього за вибіркою' },
            { id: 'top', label: 'Топ-рейтинг', value: 'Матриця', hint: '8.2 / 10', tone: 'accent' },
            { id: 'avg', label: 'Середня оцінка', value: '7.4', hint: 'на поточній сторінці' },
            { id: 'pop', label: 'Середня популярність', value: 312, tone: 'primary' },
        ],
    },
}
export default meta
type Story = StoryObj<typeof KpiBar>

export const Default: Story = {}