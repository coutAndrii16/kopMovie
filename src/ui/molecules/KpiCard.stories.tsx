import type { Meta, StoryObj } from '@storybook/react-vite'
import Stack from '../layout/Stack'
import KpiCard from './KpiCard'

const meta: Meta<typeof KpiCard> = {
    title: 'Molecules/KpiCard',
    component: KpiCard,
    tags: ['autodocs'],
    args: { label: 'Середня оцінка', value: '7.4', hint: 'на поточній сторінці' },
}
export default meta
type Story = StoryObj<typeof KpiCard>

export const Default: Story = {}

export const Tones: Story = {
    render: () => (
        <Stack direction="row">
            <KpiCard label="Знайдено" value={20001} />
            <KpiCard label="Топ-рейтинг" value="Матриця" hint="8.2 / 10" tone="accent" />
            <KpiCard label="Популярність" value={312} tone="primary" />
        </Stack>
    ),
}