import type { Meta, StoryObj } from '@storybook/react-vite'
import Stack from '../layout/Stack'
import Button from './Button'

const meta: Meta<typeof Button> = { title: 'Atoms/Button', component: Button, tags: ['autodocs'], args: { children: 'Кнопка' } }
export default meta
type Story = StoryObj<typeof Button>

export const Playground: Story = { args: { variant: 'primary' } }

export const Variants: Story = {
    render: () => (
        <Stack direction="row" gap={2}>
            {(['primary', 'secondary', 'ghost', 'danger'] as const).map((v) => (
                <Button key={v} variant={v}>
                    {v}
                </Button>
            ))}
        </Stack>
    ),
}

export const Sizes: Story = {
    render: () => (
        <Stack direction="row" gap={2} align="center">
            <Button size="sm">sm</Button>
            <Button size="md">md</Button>
        </Stack>
    ),
}

export const Disabled: Story = { args: { variant: 'primary', disabled: true } }