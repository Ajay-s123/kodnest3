const SUBMISSION_KEY = 'rb_final_submission'
const CHECKLIST_KEY = 'rb_checklist_status'

export const getSubmission = () => {
  const data = localStorage.getItem(SUBMISSION_KEY)
  return data ? JSON.parse(data) : {
    lovableLink: '',
    githubLink: '',
    deployLink: ''
  }
}

export const saveSubmission = (data) => {
  localStorage.setItem(SUBMISSION_KEY, JSON.stringify(data))
}

export const getChecklistStatus = () => {
  const data = localStorage.getItem(CHECKLIST_KEY)
  return data ? JSON.parse(data) : {
    localStorage: false,
    livePreview: false,
    templateSwitching: false,
    colorPersistence: false,
    atsCalculation: false,
    liveScoreUpdate: false,
    exportButtons: false,
    emptyStates: false,
    mobileResponsive: false,
    noConsoleErrors: false
  }
}

export const saveChecklistStatus = (status) => {
  localStorage.setItem(CHECKLIST_KEY, JSON.stringify(status))
}

export const isProjectShipped = () => {
  const submission = getSubmission()
  const checklist = getChecklistStatus()
  
  // All 3 links must be provided
  const hasAllLinks = submission.lovableLink && submission.githubLink && submission.deployLink
  
  // All 10 checklist items must be checked
  const allChecksPassed = Object.values(checklist).every(v => v === true)
  
  return hasAllLinks && allChecksPassed
}

export const validateUrl = (url) => {
  if (!url) return false
  try {
    new URL(url)
    return url.startsWith('http://') || url.startsWith('https://')
  } catch {
    return false
  }
}
