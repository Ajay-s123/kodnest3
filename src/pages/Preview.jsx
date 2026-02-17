import { useState } from 'react'
import Navigation from '../components/Navigation'
import { getResumeData } from '../store/resume'
import { getTemplate, saveTemplate, getColor, saveColor, templates, colors } from '../store/template'
import { generatePlainText, validateResume } from '../utils/export'
import { calculateATSScore } from '../utils/atsScoring'
import Resume from '../components/Resume'
import './Preview.css'

export default function Preview() {
  const data = getResumeData()
  const [template, setTemplate] = useState(getTemplate())
  const [color, setColor] = useState(getColor())
  const [showWarning, setShowWarning] = useState(false)
  const [showToast, setShowToast] = useState(false)
  
  const atsResult = calculateATSScore(data)

  const handleTemplateChange = (newTemplate) => {
    setTemplate(newTemplate)
    saveTemplate(newTemplate)
  }

  const handleColorChange = (newColor) => {
    setColor(newColor)
    saveColor(newColor)
  }

  const handlePrint = () => {
    const warnings = validateResume(data)
    if (warnings.length > 0) {
      setShowWarning(true)
      setTimeout(() => setShowWarning(false), 5000)
    }
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
    setTimeout(() => window.print(), 500)
  }

  const handleCopyText = () => {
    const warnings = validateResume(data)
    if (warnings.length > 0) {
      setShowWarning(true)
      setTimeout(() => setShowWarning(false), 5000)
    }
    const plainText = generatePlainText(data)
    navigator.clipboard.writeText(plainText)
  }

  return (
    <div className="preview-page">
      <Navigation />
      <div className="preview-actions">
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px', color: '#6a6a6a' }}>Template</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {templates.map(t => (
                <button
                  key={t}
                  onClick={() => handleTemplateChange(t)}
                  style={{
                    padding: '8px 16px',
                    background: template === t ? '#0066ff' : '#e8e7e3',
                    color: template === t ? '#fff' : '#2a2a2a',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.85rem',
                    fontWeight: '500'
                  }}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px', color: '#6a6a6a' }}>Color</div>
            <div style={{ display: 'flex', gap: '8px' }}>
              {colors.map(c => (
                <div
                  key={c.name}
                  onClick={() => handleColorChange(c.value)}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: c.value,
                    border: color === c.value ? '3px solid #0066ff' : '2px solid #d4d2cc',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="export-buttons">
          <button className="export-btn secondary" onClick={handleCopyText}>
            Copy Resume as Text
          </button>
          <button className="export-btn" onClick={handlePrint}>
            Download PDF
          </button>
        </div>
      </div>
      {showWarning && (
        <div style={{ maxWidth: '800px', margin: '24px auto', padding: '0 40px' }}>
          <div className="export-warning">
            Your resume may look incomplete.
          </div>
        </div>
      )}
      {showToast && (
        <div className="toast">
          PDF export ready! Check your downloads.
        </div>
      )}
      
      <div className="ats-score-display">
        <div className="score-circle-container">
          <div className="score-circle">
            <svg width="160" height="160">
              <circle
                className="score-circle-bg"
                cx="80"
                cy="80"
                r="70"
              />
              <circle
                className="score-circle-progress"
                cx="80"
                cy="80"
                r="70"
                stroke={atsResult.statusColor}
                strokeDasharray={`${2 * Math.PI * 70}`}
                strokeDashoffset={`${2 * Math.PI * 70 * (1 - atsResult.score / 100)}`}
              />
            </svg>
            <div className="score-text" style={{ color: atsResult.statusColor }}>
              {atsResult.score}
            </div>
          </div>
        </div>
        <div className="score-status" style={{ color: atsResult.statusColor }}>
          {atsResult.status}
        </div>
        <div style={{ color: '#6a6a6a', fontSize: '0.9rem' }}>
          ATS Readiness Score
        </div>
        
        {atsResult.suggestions.length > 0 && (
          <div className="score-suggestions">
            <div className="score-suggestions-title">Improve Your Score</div>
            {atsResult.suggestions.map((suggestion, i) => (
              <div key={i} className="score-suggestion-item">
                {suggestion}
              </div>
            ))}
          </div>
        )}
      </div>
      
      <div className="resume-container">
        <Resume data={data} template={template} color={color} />
      </div>
    </div>
  )
}
