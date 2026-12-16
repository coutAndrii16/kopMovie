import type { ReactNode } from 'react'

// Центрована колонка сторінки.
export default function Container({ children }: { children: ReactNode }) {
    return <div className="mx-auto w-full max-w-container px-6 py-10">{children}</div>
}