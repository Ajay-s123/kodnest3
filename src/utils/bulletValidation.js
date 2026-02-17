const actionVerbs = [
  'built', 'developed', 'designed', 'implemented', 'led', 'improved', 
  'created', 'optimized', 'automated', 'managed', 'launched', 'delivered',
  'established', 'increased', 'reduced', 'achieved', 'coordinated', 'executed'
]

export const validateBullet = (text) => {
  if (!text || !text.trim()) return []
  
  const suggestions = []
  const firstWord = text.trim().split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, '')
  
  if (!actionVerbs.includes(firstWord)) {
    suggestions.push('Start with a strong action verb.')
  }
  
  if (!/\d+[%kKmM]?|\d+\+|[$€£]\d+/.test(text)) {
    suggestions.push('Add measurable impact (numbers).')
  }
  
  return suggestions
}
