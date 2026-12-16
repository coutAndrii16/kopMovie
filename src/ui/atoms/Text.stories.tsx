import type { Meta, StoryObj } from '@storybook/react-vite'
import Stack from '../layout/Stack'
import Text from './Text'

const meta: Meta<typeof Text> = { title: 'Atoms/Text', component: Text, tags: ['autodocs'], args: { children: 'Текст' } }
export default meta
type Story = StoryObj<typeof Text>

export const Playground: Story = {}

export const Variants: Story = {
    render: () => (
        <Stack gap={2}>
            {(['title', 'heading', 'subheading', 'body', 'value', 'caption', 'stat'] as const).map((v) => (
                <Text key={v} variant={v}>
                    {v}
                </Text>
            ))}
        </Stack>
    ),
}

export const Tones: Story = {
    render: () => (
        <Stack gap={2}>
            {(['default', 'muted', 'primary', 'accent', 'danger'] as const).map((t) => (
                <Text key={t} tone={t}>
                    {t}
                </Text>
            ))}
        </Stack>
    ),
}