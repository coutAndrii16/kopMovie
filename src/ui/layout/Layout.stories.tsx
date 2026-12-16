import type { Meta, StoryObj } from '@storybook/react-vite'
import Card from '../atoms/Card'
import Text from '../atoms/Text'
import Container from './Container'
import Grid from './Grid'
import SidebarLayout from './SidebarLayout'
import Stack from './Stack'

const meta: Meta = { title: 'Layout/Primitives', parameters: { layout: 'padded' } }
export default meta

const Box = ({ children }: { children: string }) => (
    <Card padding="sm">
        <Text>{children}</Text>
    </Card>
)

export const StackColumn: StoryObj = {
    render: () => (
        <Stack gap={3}>
            <Box>Перший</Box>
            <Box>Другий</Box>
        </Stack>
    ),
}

export const StackRow: StoryObj = {
    render: () => (
        <Stack direction="row" gap={3} align="center" justify="between">
            <Box>Ліворуч</Box>
            <Box>Праворуч</Box>
        </Stack>
    ),
}

export const GridColumns: StoryObj = {
    render: () => (
        <Grid cols={4} gap={3}>
            {['1', '2', '3', '4', '5', '6', '7', '8'].map((n) => (
                <Box key={n}>{n}</Box>
            ))}
        </Grid>
    ),
}

export const ContainerPage: StoryObj = {
    parameters: { layout: 'fullscreen' },
    render: () => (
        <Container>
            <Box>Вміст у центрованій колонці</Box>
        </Container>
    ),
}

export const Sidebar: StoryObj = {
    render: () => (
        <SidebarLayout sidebar={<Box>Бічна панель</Box>}>
            <Box>Основний вміст</Box>
        </SidebarLayout>
    ),
}