import type { Meta, StoryObj } from '@storybook/react-vite'
import Stack from '../layout/Stack'
import Card from './Card'
import Text from './Text'

const meta: Meta<typeof Card> = {
    title: 'Atoms/Card',
    component: Card,
    tags: ['autodocs'],
    args: { children: <Text>Вміст картки</Text> },
}
export default meta
type Story = StoryObj<typeof Card>

export const Playground: Story = {}

export const Variants: Story = {
    render: () => (
        <Stack direction="row" gap={4}>
            <Card variant="outlined">
                <Text>outlined</Text>
            </Card>
            <Card variant="elevated">
                <Text>elevated</Text>
            </Card>
        </Stack>
    ),
}

export const Paddings: Story = {
    render: () => (
        <Stack direction="row" gap={4} align="start">
            {(['none', 'sm', 'md', 'lg'] as const).map((p) => (
                <Card key={p} padding={p}>
                    <Text>{p}</Text>
                </Card>
            ))}
        </Stack>
    ),
}