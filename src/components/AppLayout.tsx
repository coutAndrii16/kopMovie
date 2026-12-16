import { Link, Outlet } from 'react-router'
import { Container, Stack, Text } from '../ui'
import ThemeToggle from './ThemeToggle'

// Спільна оболонка всіх сторінок; сторінка підставляється через <Outlet />.
export default function AppLayout() {
    return (
        <Container>
            <Stack gap={8}>
                <Stack as="header" direction="row" justify="between" align="start" gap={4}>
                    <Link to="/" className="block">
                        <Text as="p" variant="title">
                            CineBoard
                        </Text>
                        <Text tone="muted">Дашборд кінопрокату на даних TMDB</Text>
                    </Link>
                    <ThemeToggle />
                </Stack>
                <Outlet />
            </Stack>
        </Container>
    )
}