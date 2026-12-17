// Спільний вигляд полів форми (Input, Select).
export const fieldClass =
    'rounded-md border bg-surface2 px-3 py-1.5 text-sm text-ink placeholder:text-muted focus:outline-none disabled:opacity-disabled'

export const fieldBorder = (invalid?: boolean): string =>
    invalid ? 'border-danger focus:border-danger' : 'border-border focus:border-primary'