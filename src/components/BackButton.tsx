import { useLocation, useNavigate } from 'react-router'
import { Button } from '../ui'

// Програмна навігація: крок назад в історії браузера (зберігає фільтри/сторінку каталогу).
export default function BackButton({ label = '← Назад' }: { label?: string }) {
    const navigate = useNavigate()
    const location = useLocation()

    const goBack = () => {
        if (location.key === 'default') navigate('/', { replace: true })
        else navigate(-1)
    }

    return (
        <Button variant="ghost" size="sm" onClick={goBack}>
            {label}
        </Button>
    )
}