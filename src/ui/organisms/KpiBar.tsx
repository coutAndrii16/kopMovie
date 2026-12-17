import Card from '../atoms/Card'
import KpiCard, { type KpiCardProps } from '../molecules/KpiCard'

export interface KpiItem extends KpiCardProps {
    id: string
}

// Смуга KPI-карток в одній картці з роздільниками.
export default function KpiBar({ items }: { items: KpiItem[] }) {
    return (
        <Card padding="none">
            <div className="flex divide-x divide-border">
                {items.map(({ id, ...props }) => (
                    <KpiCard key={id} {...props} />
                ))}
            </div>
        </Card>
    )
}