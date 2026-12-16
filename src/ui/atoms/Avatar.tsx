export interface AvatarProps {
    /** Адреса зображення; без неї показується перша літера імені. */
    src?: string | null
    name: string
}

export default function Avatar({ src, name }: AvatarProps) {
    if (src) {
        return <img src={src} alt={name} loading="lazy" className="h-avatar w-avatar shrink-0 rounded-full object-cover" />
    }
    return (
        <div
            role="img"
            aria-label={name}
            className="flex h-avatar w-avatar shrink-0 items-center justify-center rounded-full bg-surface2 text-muted"
        >
            {name.charAt(0)}
        </div>
    )
}