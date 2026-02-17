import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { hasArtifact, isStepUnlocked } from '../store/artifacts'
import './PremiumLayout.css'
import React from 'react'

const steps = [
  { num: 1, path: '/rb/01-problem', name: 'Problem' },
  { num: 2, path: '/rb/02-market', name: 'Market' },
  { num: 3, path: '/rb/03-architecture', name: 'Architecture' },
  { num: 4, path: '/rb/04-hld', name: 'HLD' },
  { num: 5, path: '/rb/05-lld', name: 'LLD' },
  { num: 6, path: '/rb/06-build', name: 'Build' },
  { num: 7, path: '/rb/07-test', name: 'Test' },
  { num: 8, path: '/rb/08-ship', name: 'Ship' }
]

export default function PremiumLayout({ step, children }) {
  const navigate = useNavigate()
  const [completed, setCompleted] = useState(hasArtifact(step))
  const [buildStatus, setBuildStatus] = useState('pending')

  useEffect(() => {
    if (!isStepUnlocked(step)) {
      navigate('/rb/01-problem')
    }
  }, [step, navigate])

  useEffect(() => {
    setCompleted(hasArtifact(step))
  }, [step])

  const handleNext = () => {
    if (completed && step < 8) {
      navigate(steps[step].path)
    } else if (step === 8 && completed) {
      navigate('/rb/proof')
    }
  }

  return (
    <div className="premium-layout">
      <div className="top-bar">
        <div className="top-left">AI Resume Builder</div>
        <div className="top-center">Project 3 — Step {step} of 8</div>
        <div className="top-right">
          <span className={`status-badge ${completed ? 'complete' : 'pending'}`}>
            {completed ? '✓ Complete' : 'In Progress'}
          </span>
        </div>
      </div>

      <div className="main-container">
        <div className="workspace">
          <div className="context-header">
            <h2>{steps[step - 1].name}</h2>
          </div>
          <div className="workspace-content">
            {React.cloneElement(children, { setCompleted, setBuildStatus })}
          </div>
        </div>

        <div className="build-panel">
          <h3>Build Panel</h3>
          <div className="build-section">
            <label>Copy This Into Lovable</label>
            <textarea readOnly value="[Artifact will appear here]" rows={8} />
            <button className="copy-btn">Copy</button>
          </div>
          <div className="build-action">
            <button className="lovable-btn">Build in Lovable</button>
          </div>
          <div className="build-feedback">
            <button className={buildStatus === 'worked' ? 'active' : ''}>It Worked</button>
            <button className={buildStatus === 'error' ? 'active' : ''}>Error</button>
            <button className={buildStatus === 'screenshot' ? 'active' : ''}>Add Screenshot</button>
          </div>
        </div>
      </div>

      <div className="proof-footer">
        <button 
          className="next-btn" 
          disabled={!completed}
          onClick={handleNext}
        >
          {step === 8 ? 'Go to Proof →' : 'Next Step →'}
        </button>
      </div>
    </div>
  )
}
