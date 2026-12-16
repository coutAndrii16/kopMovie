const rgb = (name: string) => `rgb(var(--color-${name}))`

export const chartTokens = {
    series: rgb('primary'),
    grid: rgb('border'),
    axis: rgb('muted'),
    text: rgb('ink'),
    areaOpacity: 0.2,
    margin: { top: 8, right: 8, bottom: 0, left: 0 },
    yAxisWidth: 32,
    tooltip: {
        background: rgb('surface2'),
        border: `1px solid ${rgb('border')}`,
        borderRadius: 'var(--radius-lg)',
        fontSize: 'var(--font-size-xs)',
    },
}