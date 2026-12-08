import { Link, Outlet } from 'react-router'
import ThemeToggle from './ThemeToggle'

// Спільна оболонка всіх сторінок; сторінка підставляється через <Outlet />.
export default function AppLayout() {
    return (
        <div className="mx-auto max-w-4xl px-6 py-10">
            <header className="mb-8 flex items-start justify-between gap-4">
                <Link to="/" className="block">
                    <h1 className="text-2xl font-extrabold">CineBoard</h1>
                    <p className="mt-1 text-sm text-muted">Дашборд кінопрокату на даних TMDB</p>
                </Link>
                <ThemeToggle />
            </header>
            <Outlet />
        </div>
    )
}