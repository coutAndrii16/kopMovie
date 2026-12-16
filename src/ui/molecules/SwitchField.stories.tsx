import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import SwitchField from './SwitchField'

const meta: Meta<typeof SwitchField> = { title: 'Molecules/SwitchField', component: SwitchField, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof SwitchField>

function Demo() {
    const [on, setOn] = useState(false)
    return <SwitchField label="Тема" checked={on} onChange={setOn} offLabel="Світла" onLabel="Темна" />
}

export const Controlled: Story = { render: () => <Demo /> }