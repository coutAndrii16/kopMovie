import type { Meta, StoryObj } from '@storybook/react-vite'
import Stack from '../layout/Stack'
import Badge from './Badge'

const meta: Meta<typeof Badge> = { title: 'Atoms/Badge', component: Badge, tags: ['autodocs'], args: { children: 'Драма' } }
export default meta
type Story = StoryObj<typeof Badge>

export const Playground: Story = {}

export const Variants: Story = {
    render: () => (
        <Stack direction="row" gap={2}>
            {(['neutral', 'primary', 'accent', 'success', 'danger'] as const).map((v) => (
                <Badge key={v} variant={v}>
                    {v}
                </Badge>
            ))}
        </Stack>
    ),
}

export const Sizes: Story = {
    render: () => (
        <Stack direction="row" gap={2} align="center">
            <Badge size="sm" variant="accent">sm</Badge>
            <Badge size="md" variant="accent">md</Badge>
        </Stack>
    ),
}