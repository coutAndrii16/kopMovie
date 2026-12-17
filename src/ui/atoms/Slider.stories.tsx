import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import Stack from '../layout/Stack'
import Text from './Text'
import Slider from './Slider'

const meta: Meta<typeof Slider> = { title: 'Atoms/Slider', component: Slider, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Slider>

function Demo() {
    const [value, setValue] = useState(5)
    return (
        <Stack gap={2}>
            <Text tone="muted">Значення: {value}</Text>
            <Slider min={0} max={9} step={0.5} value={value} onChange={setValue} />
        </Stack>
    )
}

export const Controlled: Story = { render: () => <Demo /> }
export const Disabled: Story = { args: { value: 3, min: 0, max: 9, disabled: true } }