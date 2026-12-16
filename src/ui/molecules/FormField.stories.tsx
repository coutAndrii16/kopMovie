import type { Meta, StoryObj } from '@storybook/react-vite'
import Input from '../atoms/Input'
import FormField from './FormField'

const meta: Meta<typeof FormField> = {
    title: 'Molecules/FormField',
    component: FormField,
    tags: ['autodocs'],
    args: { label: 'Назва фільму', children: <Input placeholder="Матриця" /> },
}
export default meta
type Story = StoryObj<typeof FormField>

export const Default: Story = {}
export const WithHint: Story = { args: { hint: 'Пошук працює за частиною назви' } }