import { useEffect } from 'react'
import { Route, Routes } from 'react-router'
import { useAppSelector } from './store/hooks'
import AppLayout from './components/AppLayout'
import HomePage from './pages/HomePage'
import MovieDetailsPage from './pages/MovieDetailsPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
    const theme = useAppSelector((s) => s.theme)

    // Єдине місце, де стан теми синхронізується з DOM.
    useEffect(() => {
        document.documentElement.dataset.theme = theme
    }, [theme])

    return (
        <Routes>
            <Route element={<AppLayout />}>
                <Route index element={<HomePage />} />
                <Route path="movie/:id" element={<MovieDetailsPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    )
}