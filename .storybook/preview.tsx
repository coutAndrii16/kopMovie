import type { Preview } from '@storybook/react-vite'
import '../src/index.css'

const preview: Preview = {
    parameters: { layout: 'centered' },
    globalTypes: {
        theme: {
            description: 'Тема дизайн-системи',
            toolbar: { title: 'Тема', icon: 'circlehollow', items: ['light', 'dark'], dynamicTitle: true },
        },
    },
    initialGlobals: { theme: 'light' },
    decorators: [
        (Story, context) => {
            document.documentElement.dataset.theme = context.globals.theme
            return Story()
        },
    ],
}

export default preview