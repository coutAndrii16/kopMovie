import type { Meta, StoryObj } from '@storybook/react-vite'
import Stack from '../layout/Stack'
import IconButton from './IconButton'

const meta: Meta<typeof IconButton> = {
    title: 'Atoms/IconButton',
    component: IconButton,
    tags: ['autodocs'],
    args: { label: 'Додати', children: '+' },
}
export default meta
type Story = StoryObj<typeof IconButton>

export const Outline: Story = {}

export const PlainToggle: Story = {
    render: () => (
        <Stack direction="row" gap={3}>
            <IconButton variant="plain" label="Додати в обране" active={false}>♡</IconButton>
            <IconButton variant="plain" label="Прибрати з обраного" active>♥</IconButton>
        </Stack>
    ),
}

export const Disabled: Story = { args: { disabled: true } }