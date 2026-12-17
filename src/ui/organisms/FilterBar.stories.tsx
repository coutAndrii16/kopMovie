import type { Meta, StoryObj } from '@storybook/react-vite'
import Input from '../atoms/Input'
import Select from '../atoms/Select'
import Slider from '../atoms/Slider'
import FormField from '../molecules/FormField'
import FilterBar from './FilterBar'

const meta: Meta<typeof FilterBar> = {
    title: 'Organisms/FilterBar',
    component: FilterBar,
    tags: ['autodocs'],
    parameters: { layout: 'padded' },
    args: {
        canReset: true,
        onReset: () => {},
        resetLabel: 'Скинути фільтри',
        search: <Input type="search" placeholder="Пошук за назвою" />,
        children: (
            <Select aria-label="Жанр">
                <option>Усі жанри</option>
                <option>Драма</option>
            </Select>
        ),
        secondary: (
            <FormField label="Мінімальний рейтинг: 5.0">
                <Slider min={0} max={9} step={0.5} value={5} onChange={() => {}} />
            </FormField>
        ),
    },
}
export default meta
type Story = StoryObj<typeof FilterBar>

export const Default: Story = {}
export const WithNote: Story = { args: { note: 'Під час пошуку жанр і рейтинг застосовуються до поточної сторінки.' } }
export const NothingToReset: Story = { args: { canReset: false } }