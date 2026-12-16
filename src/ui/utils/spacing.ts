export type Gap = 0 | 1 | 1.5 | 2 | 2.5 | 3 | 4 | 5 | 6 | 8

// Повні літерали, щоб Tailwind їх бачив при скануванні.
export const gapClass: Record<Gap, string> = {
    0: 'gap-0',
    1: 'gap-1',
    1.5: 'gap-1.5',
    2: 'gap-2',
    2.5: 'gap-2.5',
    3: 'gap-3',
    4: 'gap-4',
    5: 'gap-5',
    6: 'gap-6',
    8: 'gap-8',
}