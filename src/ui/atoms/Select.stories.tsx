import type { Meta, StoryObj } from '@storybook/react-vite'
import Select from './Select'

const meta: Meta<typeof Select> = { title: 'Atoms/Select', component: Select, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Select>

const options = (
    <>
        <option value="all">Усі жанри</option>
        <option value="1">Драма</option>
        <option value="2">Комедія</option>
    </>
)

export const Default: Story = { render: () => <Select>{options}</Select> }
export const Invalid: Story = { render: () => <Select invalid>{options}</Select> }
export const Disabled: Story = { render: () => <Select disabled>{options}</Select> }