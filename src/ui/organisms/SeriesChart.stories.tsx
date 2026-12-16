import type { Meta, StoryObj } from '@storybook/react-vite'
import Stack from '../layout/Stack'
import SeriesChart from './SeriesChart'

const data = [
    { label: '5–6', value: 2 },
    { label: '6–7', value: 6 },
    { label: '7–8', value: 9 },
    { label: '8–9', value: 3 },
]

const meta: Meta<typeof SeriesChart> = {
    title: 'Organisms/SeriesChart',
    component: SeriesChart,
    tags: ['autodocs'],
    parameters: { layout: 'padded' },
    args: { data, type: 'bar', valueLabel: 'Фільмів', formatLabel: (l) => `Оцінка ${l}` },
}
export default meta
type Story = StoryObj<typeof SeriesChart>

export const Bar: Story = {}
export const Line: Story = { args: { type: 'line' } }
export const Area: Story = { args: { type: 'area' } }

export const AllTypes: Story = {
    render: (args) => (
        <Stack gap={4}>
            {(['bar', 'line', 'area'] as const).map((type) => (
                <SeriesChart key={type} {...args} type={type} />
            ))}
        </Stack>
    ),
}