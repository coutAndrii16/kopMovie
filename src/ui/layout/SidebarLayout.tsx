import type { ReactNode } from 'react'

interface SidebarLayoutProps {
    sidebar: ReactNode
    children: ReactNode
}

// Вузька бічна колонка + основний вміст; на мобільних колонки йдуть одна під одною.
export default function SidebarLayout({ sidebar, children }: SidebarLayoutProps) {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-sidebar">
            <div className="self-start">{sidebar}</div>
            <div className="min-w-0">{children}</div>
        </div>
    )
}