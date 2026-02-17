import { useState, useEffect } from 'react'
import { hasArtifact, saveProofData, getProofData } from '../../store/artifacts'
import './Proof.css'

const steps = [
  { num: 1, name: 'Problem' },
  { num: 2, name: 'Market' },
  { num: 3, name: 'Architecture' },
  { num: 4, name: 'HLD' },
  { num: 5, name: 'LLD' },
  { num: 6, name: 'Build' },
  { num: 7, name: 'Test' },
  { num: 8, name: 'Ship' }
]

export default function Proof() {
  const [proofData, setProofData] = useState(getProofData())
  const [copied, setCopied] = useState(false)

  const allComplete = steps.every(s => hasArtifact(s.num))

  const handleChange = (field, value) => {
    const updated = { ...proofData, [field]: value }
    setProofData(updated)
    saveProofData(updated)
  }

  const handleCopySubmission = () => {
    const submission = `AI Resume Builder - Project 3 Submission

Lovable Link: ${proofData.lovableLink}
GitHub Link: ${proofData.githubLink}
Deploy Link: ${proofData.deployLink}

All 8 steps completed ✓`
    
    navigator.clipboard.writeText(submission)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="proof-page">
      <div className="proof-header">
        <h1>AI Resume Builder — Proof of Work</h1>
        <p>Project 3 — Build Track</p>
      </div>

      <div className="proof-content">
        <div className="step-status">
          <h2>Step Completion Status</h2>
          <div className="steps-grid">
            {steps.map(step => (
              <div key={step.num} className={`step-card ${hasArtifact(step.num) ? 'complete' : 'incomplete'}`}>
                <div className="step-num">{step.num}</div>
                <div className="step-name">{step.name}</div>
                <div className="step-icon">{hasArtifact(step.num) ? '✓' : '○'}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="submission-form">
          <h2>Final Submission</h2>
          
          <div className="form-group">
            <label>Lovable Link</label>
            <input
              type="text"
              value={proofData.lovableLink}
              onChange={(e) => handleChange('lovableLink', e.target.value)}
              placeholder="https://lovable.dev/projects/..."
            />
          </div>

          <div className="form-group">
            <label>GitHub Link</label>
            <input
              type="text"
              value={proofData.githubLink}
              onChange={(e) => handleChange('githubLink', e.target.value)}
              placeholder="https://github.com/..."
            />
          </div>

          <div className="form-group">
            <label>Deploy Link</label>
            <input
              type="text"
              value={proofData.deployLink}
              onChange={(e) => handleChange('deployLink', e.target.value)}
              placeholder="https://..."
            />
          </div>

          <button
            className="copy-submission-btn"
            onClick={handleCopySubmission}
            disabled={!allComplete}
          >
            {copied ? '✓ Copied!' : 'Copy Final Submission'}
          </button>

          {!allComplete && (
            <p className="warning">Complete all 8 steps to enable submission</p>
          )}
        </div>
      </div>
    </div>
  )
}
