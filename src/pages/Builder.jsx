import { useState, useEffect } from 'react'
import Navigation from '../components/Navigation'
import { getResumeData, saveResumeData, sampleData } from '../store/resume'
import { calculateATSScore } from '../utils/atsScoring'
import { validateBullet } from '../utils/bulletValidation'
import { getTemplate, saveTemplate, getColor, saveColor, templates, colors } from '../store/template'
import Resume from '../components/Resume'
import SkillsSection from '../components/SkillsSection'
import ProjectsSection from '../components/ProjectsSection'
import './Builder.css'

export default function Builder() {
  const [data, setData] = useState(getResumeData())
  const [template, setTemplate] = useState(getTemplate())
  const [color, setColor] = useState(getColor())
  const atsResult = calculateATSScore(data)

  useEffect(() => {
    saveResumeData(data)
  }, [data])

  const handleTemplateChange = (newTemplate) => {
    setTemplate(newTemplate)
    saveTemplate(newTemplate)
  }

  const handleColorChange = (newColor) => {
    setColor(newColor)
    saveColor(newColor)
  }

  const loadSample = () => setData(sampleData)

  const updatePersonal = (field, value) => {
    setData({ ...data, personal: { ...data.personal, [field]: value } })
  }

  const updateLinks = (field, value) => {
    setData({ ...data, links: { ...data.links, [field]: value } })
  }

  const addEntry = (type) => {
    const newEntry = { id: Date.now() }
    setData({ ...data, [type]: [...data[type], newEntry] })
  }

  const updateEntry = (type, id, field, value) => {
    setData({
      ...data,
      [type]: data[type].map(item => item.id === id ? { ...item, [field]: value } : item)
    })
  }

  const removeEntry = (type, id) => {
    setData({ ...data, [type]: data[type].filter(item => item.id !== id) })
  }

  return (
    <div className="builder-page">
      <Navigation />
      <div className="builder-container">
        <div className="form-panel">
          <button className="btn-sample" onClick={loadSample}>Load Sample Data</button>

          <div className="form-section">
            <h3>Personal Info</h3>
            <div className="form-group">
              <label>Name</label>
              <input value={data.personal.name} onChange={(e) => updatePersonal('name', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input value={data.personal.email} onChange={(e) => updatePersonal('email', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input value={data.personal.phone} onChange={(e) => updatePersonal('phone', e.target.value)} />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input value={data.personal.location} onChange={(e) => updatePersonal('location', e.target.value)} />
            </div>
          </div>

          <div className="form-section">
            <h3>Summary</h3>
            <div className="form-group">
              <textarea value={data.summary} onChange={(e) => setData({ ...data, summary: e.target.value })} />
            </div>
          </div>

          <div className="form-section">
            <h3>Education</h3>
            {data.education.map(edu => (
              <div key={edu.id} className="entry-item">
                <div className="form-group">
                  <label>School</label>
                  <input value={edu.school || ''} onChange={(e) => updateEntry('education', edu.id, 'school', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Degree</label>
                  <input value={edu.degree || ''} onChange={(e) => updateEntry('education', edu.id, 'degree', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Year</label>
                  <input value={edu.year || ''} onChange={(e) => updateEntry('education', edu.id, 'year', e.target.value)} />
                </div>
                <button className="btn btn-secondary" onClick={() => removeEntry('education', edu.id)}>Remove</button>
              </div>
            ))}
            <button className="btn btn-primary" onClick={() => addEntry('education')}>Add Education</button>
          </div>

          <div className="form-section">
            <h3>Experience</h3>
            {data.experience.map(exp => {
              const bulletHints = validateBullet(exp.description)
              return (
                <div key={exp.id} className="entry-item">
                  <div className="form-group">
                    <label>Company</label>
                    <input value={exp.company || ''} onChange={(e) => updateEntry('experience', exp.id, 'company', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Role</label>
                    <input value={exp.role || ''} onChange={(e) => updateEntry('experience', exp.id, 'role', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Duration</label>
                    <input value={exp.duration || ''} onChange={(e) => updateEntry('experience', exp.id, 'duration', e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Description</label>
                    <textarea value={exp.description || ''} onChange={(e) => updateEntry('experience', exp.id, 'description', e.target.value)} />
                    {bulletHints.length > 0 && exp.description && (
                      <div className="bullet-hint">{bulletHints[0]}</div>
                    )}
                  </div>
                  <button className="btn btn-secondary" onClick={() => removeEntry('experience', exp.id)}>Remove</button>
                </div>
              )
            })}
            <button className="btn btn-primary" onClick={() => addEntry('experience')}>Add Experience</button>
          </div>

          <div className="form-section">
            <h3>Projects</h3>
            <ProjectsSection
              projects={data.projects}
              onChange={(projects) => setData({ ...data, projects })}
            />
          </div>

          <div className="form-section">
            <h3>Skills</h3>
            <SkillsSection
              skills={data.skills}
              onChange={(skills) => setData({ ...data, skills })}
            />
          </div>

          <div className="form-section">
            <h3>Links</h3>
            <div className="form-group">
              <label>GitHub</label>
              <input value={data.links.github} onChange={(e) => updateLinks('github', e.target.value)} />
            </div>
            <div className="form-group">
              <label>LinkedIn</label>
              <input value={data.links.linkedin} onChange={(e) => updateLinks('linkedin', e.target.value)} />
            </div>
          </div>
        </div>

        <div className="preview-panel">
          <div className="template-picker">
            <div className="template-picker-title">Template</div>
            <div className="template-thumbnails">
              {templates.map(t => (
                <div
                  key={t}
                  className={`template-thumbnail ${template === t ? 'active' : ''}`}
                  onClick={() => handleTemplateChange(t)}
                >
                  <div className={`template-sketch ${t.toLowerCase()}`}>
                    {t === 'Classic' && (
                      <>
                        <div className="sketch-header"></div>
                        <div className="sketch-section"></div>
                        <div className="sketch-section"></div>
                        <div className="sketch-section"></div>
                      </>
                    )}
                    {t === 'Modern' && (
                      <>
                        <div className="sketch-sidebar"></div>
                        <div className="sketch-main">
                          <div className="sketch-section"></div>
                          <div className="sketch-section"></div>
                          <div className="sketch-section"></div>
                        </div>
                      </>
                    )}
                    {t === 'Minimal' && (
                      <>
                        <div className="sketch-header"></div>
                        <div className="sketch-section"></div>
                        <div className="sketch-section"></div>
                        <div className="sketch-section"></div>
                      </>
                    )}
                  </div>
                  <div className="template-name">{t}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="color-picker">
            <div className="color-picker-title">Color Theme</div>
            <div className="color-circles">
              {colors.map(c => (
                <div
                  key={c.name}
                  className={`color-circle ${color === c.value ? 'active' : ''}`}
                  style={{ background: c.value }}
                  onClick={() => handleColorChange(c.value)}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          <div className="ats-score-section">
            <div className="ats-score-label">ATS Readiness Score</div>
            <div className="ats-score-value" style={{ color: atsResult.statusColor }}>{atsResult.score}/100</div>
            <div className="ats-score-bar">
              <div className="ats-score-fill" style={{ width: `${atsResult.score}%`, background: atsResult.statusColor }} />
            </div>
            <div style={{ fontSize: '0.85rem', fontWeight: '600', color: atsResult.statusColor, marginTop: '8px' }}>
              {atsResult.status}
            </div>
            {atsResult.suggestions.length > 0 && (
              <div className="ats-suggestions">
                <div className="ats-suggestions-title">Quick Wins</div>
                {atsResult.suggestions.slice(0, 3).map((suggestion, i) => (
                  <div key={i} className="ats-suggestion">{suggestion}</div>
                ))}
              </div>
            )}
          </div>

          <h3 style={{ fontFamily: 'Georgia, serif', marginBottom: '24px' }}>Live Preview</h3>
          <Resume data={data} template={template} color={color} />
        </div>
      </div>
    </div>
  )
}
