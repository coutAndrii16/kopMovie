import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import SegmentedControl from './SegmentedControl'

const meta: Meta<typeof SegmentedControl> = {
    title: 'Molecules/SegmentedControl',
    component: SegmentedControl,
    tags: ['autodocs'],
}
export default meta
type Story = StoryObj<typeof SegmentedControl>

type Kind = 'bar' | 'line' | 'area'
const options: { value: Kind; label: string }[] = [
    { value: 'bar', label: 'Стовпчики' },
    { value: 'line', label: 'Лінія' },
    { value: 'area', label: 'Область' },
]

function Demo() {
    const [value, setValue] = useState<Kind>('bar')
    return <SegmentedControl label="Тип графіка" value={value} options={options} onChange={setValue} />
}

export const Controlled: Story = { render: () => <Demo /> }