import type { Meta, StoryObj } from '@storybook/react-vite'
import Stack from '../layout/Stack'
import Input from './Input'

const meta: Meta<typeof Input> = {
    title: 'Atoms/Input',
    component: Input,
    tags: ['autodocs'],
    args: { placeholder: 'Пошук за назвою' },
}
export default meta
type Story = StoryObj<typeof Input>

export const Default: Story = {}

export const States: Story = {
    render: () => (
        <Stack gap={3}>
            <Input placeholder="Звичайний" />
            <Input placeholder="З помилкою" invalid />
            <Input placeholder="Вимкнений" disabled />
        </Stack>
    ),
}