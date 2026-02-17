export const generatePlainText = (data) => {
  let text = ''

  // Name and Contact
  if (data.personal.name) {
    text += `${data.personal.name}\n`
  }
  const contact = [data.personal.email, data.personal.phone, data.personal.location]
    .filter(Boolean)
    .join(' | ')
  if (contact) {
    text += `${contact}\n`
  }
  text += '\n'

  // Summary
  if (data.summary) {
    text += 'SUMMARY\n'
    text += `${data.summary}\n\n`
  }

  // Experience
  if (data.experience.length > 0 && data.experience.some(e => e.role || e.company)) {
    text += 'EXPERIENCE\n'
    data.experience.filter(e => e.role || e.company).forEach(exp => {
      if (exp.role) text += `${exp.role}\n`
      const meta = [exp.company, exp.duration].filter(Boolean).join(' | ')
      if (meta) text += `${meta}\n`
      if (exp.description) text += `${exp.description}\n`
      text += '\n'
    })
  }

  // Projects
  if (data.projects.length > 0 && data.projects.some(p => p.title)) {
    text += 'PROJECTS\n'
    data.projects.filter(p => p.title).forEach(proj => {
      text += `${proj.title}\n`
      if (proj.description) text += `${proj.description}\n`
      if (proj.techStack && proj.techStack.length > 0) text += `Technologies: ${proj.techStack.join(', ')}\n`
      if (proj.liveUrl) text += `Live: ${proj.liveUrl}\n`
      if (proj.githubUrl) text += `GitHub: ${proj.githubUrl}\n`
      text += '\n'
    })
  }

  // Education
  if (data.education.length > 0 && data.education.some(e => e.degree || e.school)) {
    text += 'EDUCATION\n'
    data.education.filter(e => e.degree || e.school).forEach(edu => {
      if (edu.degree) text += `${edu.degree}\n`
      const meta = [edu.school, edu.year].filter(Boolean).join(' | ')
      if (meta) text += `${meta}\n`
      text += '\n'
    })
  }

  // Skills
  const hasSkills = data.skills.technical?.length > 0 || data.skills.soft?.length > 0 || data.skills.tools?.length > 0
  if (hasSkills) {
    text += 'SKILLS\n'
    if (data.skills.technical?.length > 0) {
      text += `Technical: ${data.skills.technical.join(', ')}\n`
    }
    if (data.skills.soft?.length > 0) {
      text += `Soft Skills: ${data.skills.soft.join(', ')}\n`
    }
    if (data.skills.tools?.length > 0) {
      text += `Tools: ${data.skills.tools.join(', ')}\n`
    }
    text += '\n'
  }

  // Links
  if (data.links.github || data.links.linkedin) {
    text += 'LINKS\n'
    if (data.links.github) text += `GitHub: ${data.links.github}\n`
    if (data.links.linkedin) text += `LinkedIn: ${data.links.linkedin}\n`
  }

  return text.trim()
}

export const validateResume = (data) => {
  const warnings = []

  if (!data.personal.name) {
    warnings.push('Missing name')
  }

  const hasContent = data.experience.length > 0 || data.projects.length > 0
  if (!hasContent) {
    warnings.push('No experience or projects')
  }

  return warnings
}
