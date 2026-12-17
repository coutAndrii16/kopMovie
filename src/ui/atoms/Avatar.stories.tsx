import type { Meta, StoryObj } from '@storybook/react-vite'
import Avatar from './Avatar'

const meta: Meta<typeof Avatar> = { title: 'Atoms/Avatar', component: Avatar, tags: ['autodocs'], args: { name: 'Кіану Рівз' } }
export default meta
type Story = StoryObj<typeof Avatar>

export const Initial: Story = {}