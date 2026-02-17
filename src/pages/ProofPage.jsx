import { useState, useEffect } from 'react'
import Navigation from '../components/Navigation'
import { getSubmission, saveSubmission, getChecklistStatus, saveChecklistStatus, isProjectShipped, validateUrl } from '../store/proof'
import './ProofPage.css'

const steps = [
  { num: 1, name: 'Foundation' },
  { num: 2, name: 'Builder' },
  { num: 3, name: 'Auto-save' },
  { num: 4, name: 'Templates' },
  { num: 5, name: 'Export' },
  { num: 6, name: 'Skills' },
  { num: 7, name: 'Colors' },
  { num: 8, name: 'ATS Score' }
]

const checklistItems = [
  { key: 'localStorage', label: 'All form sections save to localStorage' },
  { key: 'livePreview', label: 'Live preview updates in real-time' },
  { key: 'templateSwitching', label: 'Template switching preserves data' },
  { key: 'colorPersistence', label: 'Color theme persists after refresh' },
  { key: 'atsCalculation', label: 'ATS score calculates correctly' },
  { key: 'liveScoreUpdate', label: 'Score updates live on edit' },
  { key: 'exportButtons', label: 'Export buttons work (copy/download)' },
  { key: 'emptyStates', label: 'Empty states handled gracefully' },
  { key: 'mobileResponsive', label: 'Mobile responsive layout works' },
  { key: 'noConsoleErrors', label: 'No console errors on any page' }
]

export default function ProofPage() {
  const [submission, setSubmission] = useState(getSubmission())
  const [checklist, setChecklist] = useState(getChecklistStatus())
  const [errors, setErrors] = useState({})
  const [copied, setCopied] = useState(false)
  const shipped = isProjectShipped()

  useEffect(() => {
    saveSubmission(submission)
  }, [submission])

  useEffect(() => {
    saveChecklistStatus(checklist)
  }, [checklist])

  const handleInputChange = (field, value) => {
    setSubmission({ ...submission, [field]: value })
    if (errors[field]) {
      setErrors({ ...errors, [field]: null })
    }
  }

  const handleChecklistToggle = (key) => {
    setChecklist({ ...checklist, [key]: !checklist[key] })
  }

  const validateSubmission = () => {
    const newErrors = {}
    if (!validateUrl(submission.lovableLink)) {
      newErrors.lovableLink = 'Please enter a valid URL starting with http:// or https://'
    }
    if (!validateUrl(submission.githubLink)) {
      newErrors.githubLink = 'Please enter a valid URL starting with http:// or https://'
    }
    if (!validateUrl(submission.deployLink)) {
      newErrors.deployLink = 'Please enter a valid URL starting with http:// or https://'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const generateSubmissionText = () => {
    return `------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${submission.lovableLink}
GitHub Repository: ${submission.githubLink}
Live Deployment: ${submission.deployLink}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------`
  }

  const handleCopySubmission = () => {
    if (!validateSubmission()) return
    
    const text = generateSubmissionText()
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const allChecksPassed = Object.values(checklist).every(v => v === true)
  const hasAllLinks = submission.lovableLink && submission.githubLink && submission.deployLink

  return (
    <div className="proof-page">
      <Navigation />
      <div className="proof-container">
        <div className="proof-header">
          <h1>Project 3 — Proof of Work</h1>
          <p>AI Resume Builder — Build Track</p>
          <div className={`status-indicator ${shipped ? 'shipped' : 'in-progress'}`}>
            {shipped ? '✓ Shipped' : 'In Progress'}
          </div>
        </div>

        {shipped && (
          <div className="shipped-message">
            <h3>Project 3 Shipped Successfully.</h3>
            <p>All requirements met. Ready for review.</p>
          </div>
        )}

        <div className="proof-section">
          <h2>Step Completion Overview</h2>
          <div className="steps-overview">
            {steps.map(step => (
              <div key={step.num} className="step-badge complete">
                <div className="step-number">{step.num}</div>
                <div className="step-label">{step.name}</div>
              </div>
            ))}
          </div>
          <p style={{ color: '#16a34a', fontWeight: '600', textAlign: 'center' }}>
            ✓ All 8 steps completed
          </p>
        </div>

        <div className="proof-section">
          <h2>Artifact Collection</h2>
          <p style={{ color: '#6a6a6a', marginBottom: '24px', fontSize: '0.9rem' }}>
            Required to mark project as Shipped
          </p>

          <div className="form-field">
            <label>Lovable Project Link *</label>
            <input
              type="text"
              value={submission.lovableLink}
              onChange={(e) => handleInputChange('lovableLink', e.target.value)}
              placeholder="https://lovable.dev/projects/..."
              className={errors.lovableLink ? 'error' : ''}
            />
            {errors.lovableLink && (
              <div className="error-message">{errors.lovableLink}</div>
            )}
          </div>

          <div className="form-field">
            <label>GitHub Repository Link *</label>
            <input
              type="text"
              value={submission.githubLink}
              onChange={(e) => handleInputChange('githubLink', e.target.value)}
              placeholder="https://github.com/username/repo"
              className={errors.githubLink ? 'error' : ''}
            />
            {errors.githubLink && (
              <div className="error-message">{errors.githubLink}</div>
            )}
          </div>

          <div className="form-field">
            <label>Deployed URL *</label>
            <input
              type="text"
              value={submission.deployLink}
              onChange={(e) => handleInputChange('deployLink', e.target.value)}
              placeholder="https://your-resume-builder.com"
              className={errors.deployLink ? 'error' : ''}
            />
            {errors.deployLink && (
              <div className="error-message">{errors.deployLink}</div>
            )}
          </div>
        </div>

        <div className="proof-section">
          <h2>Validation Checklist</h2>
          <p style={{ color: '#6a6a6a', marginBottom: '24px', fontSize: '0.9rem' }}>
            All 10 tests must pass to ship
          </p>

          <div className="checklist">
            {checklistItems.map(item => (
              <div key={item.key} className="checklist-item">
                <input
                  type="checkbox"
                  className="checklist-checkbox"
                  checked={checklist[item.key]}
                  onChange={() => handleChecklistToggle(item.key)}
                />
                <label className="checklist-label">{item.label}</label>
              </div>
            ))}
          </div>

          <p style={{ 
            color: allChecksPassed ? '#16a34a' : '#6a6a6a', 
            fontWeight: '600',
            textAlign: 'center'
          }}>
            {allChecksPassed ? '✓ All tests passed' : `${Object.values(checklist).filter(v => v).length}/10 tests passed`}
          </p>
        </div>

        <div className="proof-section">
          <h2>Final Submission</h2>
          
          {hasAllLinks && validateSubmission() && (
            <div className="submission-preview">
              {generateSubmissionText()}
            </div>
          )}

          <button
            className="submit-button"
            onClick={handleCopySubmission}
            disabled={!hasAllLinks || !allChecksPassed}
          >
            {copied ? '✓ Copied!' : 'Copy Final Submission'}
          </button>

          {(!hasAllLinks || !allChecksPassed) && (
            <p style={{ 
              color: '#6a6a6a', 
              fontSize: '0.85rem', 
              textAlign: 'center',
              marginTop: '16px'
            }}>
              {!hasAllLinks && 'Please provide all 3 links. '}
              {!allChecksPassed && 'Please complete all 10 checklist items.'}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
