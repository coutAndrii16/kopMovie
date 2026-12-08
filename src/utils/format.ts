const usd = new Intl.NumberFormat('uk-UA', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export const formatMoney = (value: number) => (value > 0 ? usd.format(value) : '—')

export function formatRuntime(minutes: number | null): string {
    if (!minutes) return '—'
    return `${Math.floor(minutes / 60)} год ${minutes % 60} хв`
}