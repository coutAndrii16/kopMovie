import { useNavigate } from 'react-router'
import { Button, EmptyState } from '../ui'

export default function NotFoundPage({ message = 'Сторінку не знайдено' }: { message?: string }) {
    const navigate = useNavigate()
    return (
        <EmptyState
            title="404"
            description={message}
            action={
                <Button size="sm" onClick={() => navigate('/')}>
                    ← На головну
                </Button>
            }
        />
    )
}