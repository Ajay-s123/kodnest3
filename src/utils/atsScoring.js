const actionVerbs = ['built', 'led', 'designed', 'improved', 'created', 'developed', 'managed', 'implemented', 'launched', 'achieved', 'increased', 'reduced', 'optimized', 'established', 'coordinated']

export const calculateATSScore = (data) => {
  let score = 0
  const suggestions = []

  // Name (+10)
  if (data.personal.name) {
    score += 10
  } else {
    suggestions.push('Add your name (+10 points)')
  }

  // Email (+10)
  if (data.personal.email) {
    score += 10
  } else {
    suggestions.push('Add your email (+10 points)')
  }

  // Summary > 50 chars (+10)
  if (data.summary && data.summary.length > 50) {
    score += 10
  } else {
    suggestions.push('Add a professional summary with 50+ characters (+10 points)')
  }

  // Experience with bullets (+15)
  if (data.experience.length > 0 && data.experience.some(e => e.description)) {
    score += 15
  } else {
    suggestions.push('Add at least 1 experience entry with description (+15 points)')
  }

  // Education (+10)
  if (data.education.length > 0) {
    score += 10
  } else {
    suggestions.push('Add your education (+10 points)')
  }

  // Skills (+10)
  const totalSkills = (data.skills.technical?.length || 0) + (data.skills.soft?.length || 0) + (data.skills.tools?.length || 0)
  if (totalSkills >= 5) {
    score += 10
  } else {
    suggestions.push(`Add at least 5 skills (currently ${totalSkills}) (+10 points)`)
  }

  // Projects (+10)
  if (data.projects.length > 0) {
    score += 10
  } else {
    suggestions.push('Add at least 1 project (+10 points)')
  }

  // Phone (+5)
  if (data.personal.phone) {
    score += 5
  } else {
    suggestions.push('Add your phone number (+5 points)')
  }

  // LinkedIn (+5)
  if (data.links.linkedin) {
    score += 5
  } else {
    suggestions.push('Add your LinkedIn profile (+5 points)')
  }

  // GitHub (+5)
  if (data.links.github) {
    score += 5
  } else {
    suggestions.push('Add your GitHub profile (+5 points)')
  }

  // Action verbs in summary (+10)
  if (data.summary) {
    const hasActionVerb = actionVerbs.some(verb => 
      data.summary.toLowerCase().includes(verb)
    )
    if (hasActionVerb) {
      score += 10
    } else {
      suggestions.push('Use action verbs in your summary (built, led, designed, etc.) (+10 points)')
    }
  }

  // Determine status
  let status = 'Needs Work'
  let statusColor = '#dc2626'
  if (score >= 71) {
    status = 'Strong Resume'
    statusColor = '#16a34a'
  } else if (score >= 41) {
    status = 'Getting There'
    statusColor = '#f59e0b'
  }

  return {
    score: Math.min(100, score),
    status,
    statusColor,
    suggestions: suggestions.slice(0, 5)
  }
}
