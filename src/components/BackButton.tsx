import { useLocation, useNavigate } from 'react-router'

// Програмна навігація: крок назад в історії браузера (зберігає фільтри/сторінку каталогу).
export default function BackButton({ label = '← Назад' }: { label?: string }) {
    const navigate = useNavigate()
    const location = useLocation()

    const goBack = () => {
        if (location.key === 'default') navigate('/', { replace: true })
        else navigate(-1)
    }

    return (
        <button
            type="button"
            onClick={goBack}
            className="mb-4 inline-block text-sm text-muted transition-colors hover:text-ink"
        >
            {label}
        </button>
    )
}