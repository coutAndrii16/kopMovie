import type { Meta, StoryObj } from '@storybook/react-vite'
import Stack from '../layout/Stack'
import Spinner from './Spinner'

const meta: Meta<typeof Spinner> = { title: 'Atoms/Spinner', component: Spinner, tags: ['autodocs'] }
export default meta
type Story = StoryObj<typeof Spinner>

export const Playground: Story = {}

export const Sizes: Story = {
    render: () => (
        <Stack direction="row" gap={4} align="center">
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
        </Stack>
    ),
}