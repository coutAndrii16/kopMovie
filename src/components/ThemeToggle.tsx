import Toggle from './Toggle'
import { useTheme } from '../hooks/useTheme'

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme()
    return <Toggle label="Тема" isOn={theme === 'dark'} onToggle={toggleTheme} labelOff="Світла" labelOn="Темна" />
}