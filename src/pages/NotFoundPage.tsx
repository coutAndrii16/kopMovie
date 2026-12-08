import { Link } from 'react-router'

export default function NotFoundPage({ message = 'Сторінку не знайдено' }: { message?: string }) {
    return (
        <div className="rounded-xl border border-border bg-surface p-8 text-center">
            <h1 className="text-xl font-bold">404</h1>
            <p className="mt-2 text-sm text-muted">{message}</p>
            <Link to="/" className="mt-4 inline-block text-sm text-indigo underline">
                ← На головну
            </Link>
        </div>
    )
}