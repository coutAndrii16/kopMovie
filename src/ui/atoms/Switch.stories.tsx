import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import Switch from './Switch'

const meta: Meta<typeof Switch> = { title: 'Atoms/Switch', component: Switch, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Switch>

function Demo() {
    const [checked, setChecked] = useState(false)
    return <Switch aria-label="Демо" checked={checked} onCheckedChange={setChecked} />
}

export const Controlled: Story = { render: () => <Demo /> }
export const Disabled: Story = { args: { checked: true, disabled: true, 'aria-label': 'Вимкнений' } }