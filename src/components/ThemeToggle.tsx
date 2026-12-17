import { SwitchField } from '../ui'
import { useTheme } from '../hooks/useTheme'

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme()
    return (
        <SwitchField
            label="Тема"
            checked={theme === 'dark'}
            onChange={() => toggleTheme()}
            offLabel="Світла"
            onLabel="Темна"
        />
    )
}