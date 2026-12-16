const v = (name) => `var(--${name})`
const color = (name) => `rgb(var(--color-${name}) / <alpha-value>)`
const text = (size, leading = 'normal') => [v(`font-size-${size}`), { lineHeight: v(`leading-${leading}`) }]

const spacingKeys = [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 8, 9, 10, 12, 16]

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    // Це заміна, а не extend: у проєкті існують лише значення з токенів (tokens.css).
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      bg: color('bg'),
      surface: color('surface'),
      surface2: color('surface2'),
      border: color('border'),
      ink: color('ink'),
      muted: color('muted'),
      primary: color('primary'),
      'on-primary': color('on-primary'),
      accent: color('accent'),
      success: color('success'),
      danger: color('danger'),
      'on-danger': color('on-danger'),
    },
    borderColor: ({ theme }) => ({ ...theme('colors'), DEFAULT: theme('colors.border') }),
    fontFamily: { sans: v('font-sans') },
    fontSize: {
      xs: text('xs'),
      sm: text('sm'),
      base: text('base'),
      lg: text('lg'),
      xl: text('xl'),
      '2xl': text('2xl', 'tight'),
    },
    fontWeight: {
      normal: v('font-weight-regular'),
      medium: v('font-weight-medium'),
      semibold: v('font-weight-semibold'),
      bold: v('font-weight-bold'),
      extrabold: v('font-weight-extrabold'),
    },
    lineHeight: { none: v('leading-none'), tight: v('leading-tight'), normal: v('leading-normal') },
    borderRadius: {
      none: '0',
      sm: v('radius-sm'),
      md: v('radius-md'),
      lg: v('radius-lg'),
      xl: v('radius-xl'),
      full: v('radius-full'),
    },
    boxShadow: { none: 'none', sm: v('shadow-sm'), md: v('shadow-md') },
    spacing: {
      px: '1px',
      ...Object.fromEntries(spacingKeys.map((k) => [k, v(`space-${String(k).replace('.', '-')}`)])),
    },
    extend: {
      width: { avatar: v('size-avatar'), slider: v('size-slider') },
      height: { avatar: v('size-avatar'), chart: v('size-chart') },
      maxWidth: { container: v('size-container') },
      minWidth: { field: v('size-field-min') },
      gridTemplateColumns: { sidebar: `${v('size-sidebar')} minmax(0, 1fr)` },
      opacity: { disabled: v('opacity-disabled'), loading: v('opacity-loading') },
      transitionDuration: { DEFAULT: v('duration-base') },
    },
  },
  plugins: [],
}