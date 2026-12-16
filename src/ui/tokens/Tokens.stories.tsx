import type { ReactNode } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'

const colors = ['bg', 'surface', 'surface2', 'border', 'ink', 'muted', 'primary', 'accent', 'success', 'danger']
const spacing = ['0-5', '1', '1-5', '2', '2-5', '3', '3-5', '4', '5', '6', '8', '9', '10', '12', '16']
const radii = ['sm', 'md', 'lg', 'xl', 'full']
const shadows = ['sm', 'md']
const fontSizes = ['xs', 'sm', 'base', 'lg', 'xl', '2xl']
const fontWeights = ['regular', 'medium', 'semibold', 'bold', 'extrabold']

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="flex flex-col gap-3">
            <h2 className="text-lg font-bold text-ink">{title}</h2>
            {children}
        </section>
    )
}
function Tokens() {
    return (
        <div className="flex flex-col gap-8 text-ink">
            <Section title="Кольори (семантичні, світла/темна тема через перемикач у панелі)">
                <div className="grid grid-cols-4 gap-3">
                    {colors.map((name) => (
                        <div key={name} className="flex flex-col gap-1">
                            <div
                                className="h-avatar rounded-md border border-border"
                                style={{ backgroundColor: `rgb(var(--color-${name}))` }}
                            />
                            <code className="text-xs">--color-{name}</code>
                        </div>
                    ))}
                </div>
            </Section>

            <Section title="Відступи">
                <div className="flex flex-col gap-2">
                    {spacing.map((s) => (
                        <div key={s} className="flex items-center gap-3">
                            <code className="w-16 text-xs">--space-{s}</code>
                            <div className="h-3 rounded-sm bg-primary" style={{ width: `var(--space-${s})` }} />
                        </div>
                    ))}
                </div>
            </Section>

            <Section title="Радіуси">
                <div className="flex gap-4">
                    {radii.map((r) => (
                        <div key={r} className="flex flex-col items-center gap-1">
                            <div
                                className="h-avatar w-avatar border border-border bg-surface2"
                                style={{ borderRadius: `var(--radius-${r})` }}
                            />
                            <code className="text-xs">{r}</code>
                        </div>
                    ))}
                </div>
            </Section>

            <Section title="Тіні">
                <div className="flex gap-6">
                    {shadows.map((s) => (
                        <div key={s} className="flex flex-col items-center gap-1">
                            <div
                                className="h-avatar w-avatar rounded-lg bg-surface"
                                style={{ boxShadow: `var(--shadow-${s})` }}
                            />
                            <code className="text-xs">{s}</code>
                        </div>
                    ))}
                </div>
            </Section>

            <Section title="Типографіка">
                <div className="flex flex-col gap-1">
                    {fontSizes.map((s) => (
                        <p key={s} style={{ fontSize: `var(--font-size-${s})` }}>
                            Aa, розмір {s}
                        </p>
                    ))}
                    {fontWeights.map((w) => (
                        <p key={w} style={{ fontWeight: `var(--font-weight-${w})` }}>
                            Aa, насиченість {w}
                        </p>
                    ))}
                </div>
            </Section>
        </div>
    )
}

const meta: Meta = { title: 'Foundations/Tokens', parameters: { layout: 'padded' } }
export default meta

export const Overview: StoryObj = { render: () => <Tokens /> }