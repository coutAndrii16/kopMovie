import { Route, Routes } from 'react-router'
import ThemeProvider from './context/ThemeProvider'
import CatalogProvider from './context/CatalogProvider'
import AppLayout from './components/AppLayout'
import HomePage from './pages/HomePage'
import MovieDetailsPage from './pages/MovieDetailsPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
    return (
        <ThemeProvider>
            <CatalogProvider>
                <Routes>
                    <Route element={<AppLayout />}>
                        <Route index element={<HomePage />} />
                        <Route path="movie/:id" element={<MovieDetailsPage />} />
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>
                </Routes>
            </CatalogProvider>
        </ThemeProvider>
    )
}