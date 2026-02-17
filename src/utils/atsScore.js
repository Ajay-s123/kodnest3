export const calculateATSScore = (data) => {
  let score = 0
  const suggestions = []
  const improvements = []

  // Summary: 40-120 words (+15)
  const summaryWords = data.summary.trim().split(/\s+/).filter(w => w.length > 0).length
  if (summaryWords >= 40 && summaryWords <= 120) {
    score += 15
  } else if (summaryWords < 40) {
    suggestions.push('Write a stronger summary (40–120 words).')
    improvements.push('Expand your summary to 40-120 words for better ATS performance.')
  }

  // Projects: at least 2 (+10)
  if (data.projects.length >= 2) {
    score += 10
  } else {
    suggestions.push('Add at least 2 projects.')
    improvements.push('Add more projects to demonstrate your hands-on experience.')
  }

  // Experience: at least 1 (+10)
  if (data.experience.length >= 1) {
    score += 10
  } else {
    improvements.push('Add experience entries (internships, freelance, or project work).')
  }

  // Skills: at least 8 items (+10)
  const totalSkills = (data.skills.technical?.length || 0) + (data.skills.soft?.length || 0) + (data.skills.tools?.length || 0)
  if (totalSkills >= 8) {
    score += 10
  } else {
    suggestions.push('Add more skills (target 8+).')
    improvements.push('Expand your skills list to at least 8 items.')
  }

  // Links: GitHub or LinkedIn (+10)
  if (data.links.github || data.links.linkedin) {
    score += 10
  }

  // Numbers in experience/projects (+15)
  const hasNumbers = [...data.experience, ...data.projects].some(item => {
    const text = (item.description || '') + (item.title || '') + (item.name || '')
    return /\d+[%kKmM]?|\d+\+|[$€£]\d+/.test(text)
  })
  if (hasNumbers) {
    score += 15
  } else {
    suggestions.push('Add measurable impact (numbers) in bullets.')
    improvements.push('Include quantifiable achievements (%, numbers, metrics) in your descriptions.')
  }

  // Education: complete fields (+10)
  const hasCompleteEducation = data.education.some(edu => 
    edu.school && edu.degree && edu.year
  )
  if (hasCompleteEducation) {
    score += 10
  }

  // Additional points for remaining to reach 100
  const remaining = 100 - score
  if (remaining > 0) {
    if (data.personal.name && data.personal.email) score += Math.min(10, remaining)
  }

  return {
    score: Math.min(100, score),
    suggestions: suggestions.slice(0, 3),
    improvements: improvements.slice(0, 3)
  }
}
