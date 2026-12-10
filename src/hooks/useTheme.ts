import { useCallback } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { toggleTheme as toggleThemeAction } from '../store/slices/themeSlice'

export function useTheme() {
    const theme = useAppSelector((s) => s.theme)
    const dispatch = useAppDispatch()
    const toggleTheme = useCallback(() => dispatch(toggleThemeAction()), [dispatch])
    return { theme, toggleTheme }
}