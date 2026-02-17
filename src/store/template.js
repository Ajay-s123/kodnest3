const TEMPLATE_KEY = 'resumeTemplate'
const COLOR_KEY = 'resumeColor'

export const templates = ['Classic', 'Modern', 'Minimal']

export const colors = [
  { name: 'Teal', value: 'hsl(168, 60%, 40%)' },
  { name: 'Navy', value: 'hsl(220, 60%, 35%)' },
  { name: 'Burgundy', value: 'hsl(345, 60%, 35%)' },
  { name: 'Forest', value: 'hsl(150, 50%, 30%)' },
  { name: 'Charcoal', value: 'hsl(0, 0%, 25%)' }
]

export const getTemplate = () => {
  return localStorage.getItem(TEMPLATE_KEY) || 'Classic'
}

export const saveTemplate = (template) => {
  localStorage.setItem(TEMPLATE_KEY, template)
}

export const getColor = () => {
  return localStorage.getItem(COLOR_KEY) || colors[0].value
}

export const saveColor = (color) => {
  localStorage.setItem(COLOR_KEY, color)
}
