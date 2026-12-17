import type { Meta, StoryObj } from '@storybook/react-vite'
import Stack from '../layout/Stack'
import Alert from './Alert'

const meta: Meta<typeof Alert> = { title: 'Molecules/Alert', component: Alert, tags: ['autodocs'], args: { children: 'Повідомлення' } }
export default meta
type Story = StoryObj<typeof Alert>

export const Playground: Story = {}

export const Variants: Story = {
    render: () => (
        <Stack gap={3}>
            <Alert>Інформаційне повідомлення</Alert>
            <Alert variant="danger">Помилка запиту: TMDB API 401</Alert>
        </Stack>
    ),
}