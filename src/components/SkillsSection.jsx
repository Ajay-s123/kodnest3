import { useState } from 'react'

export default function SkillsSection({ skills, onChange }) {
  const [inputs, setInputs] = useState({ technical: '', soft: '', tools: '' })
  const [suggesting, setSuggesting] = useState(false)

  const addSkill = (category, value) => {
    if (!value.trim()) return
    const updated = { ...skills, [category]: [...skills[category], value.trim()] }
    onChange(updated)
    setInputs({ ...inputs, [category]: '' })
  }

  const removeSkill = (category, index) => {
    const updated = { ...skills, [category]: skills[category].filter((_, i) => i !== index) }
    onChange(updated)
  }

  const handleKeyDown = (category, e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addSkill(category, inputs[category])
    }
  }

  const suggestSkills = () => {
    setSuggesting(true)
    setTimeout(() => {
      const suggested = {
        technical: [...new Set([...skills.technical, 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'])],
        soft: [...new Set([...skills.soft, 'Team Leadership', 'Problem Solving'])],
        tools: [...new Set([...skills.tools, 'Git', 'Docker', 'AWS'])]
      }
      onChange(suggested)
      setSuggesting(false)
    }, 1000)
  }

  const categories = [
    { key: 'technical', label: 'Technical Skills' },
    { key: 'soft', label: 'Soft Skills' },
    { key: 'tools', label: 'Tools & Technologies' }
  ]

  return (
    <div>
      {categories.map(cat => (
        <div key={cat.key} className="skill-category">
          <div className="skill-category-header">
            <span className="skill-category-title">{cat.label}</span>
            <span className="skill-count">({skills[cat.key].length})</span>
          </div>
          <div className="tag-input-container">
            {skills[cat.key].map((skill, i) => (
              <div key={i} className="tag-chip">
                {skill}
                <button
                  className="tag-chip-remove"
                  onClick={() => removeSkill(cat.key, i)}
                  type="button"
                >
                  ×
                </button>
              </div>
            ))}
            <input
              className="tag-input"
              value={inputs[cat.key]}
              onChange={(e) => setInputs({ ...inputs, [cat.key]: e.target.value })}
              onKeyDown={(e) => handleKeyDown(cat.key, e)}
              placeholder="Type and press Enter"
            />
          </div>
        </div>
      ))}
      <button
        className="suggest-skills-btn"
        onClick={suggestSkills}
        disabled={suggesting}
        type="button"
      >
        {suggesting ? 'Suggesting...' : '✨ Suggest Skills'}
      </button>
    </div>
  )
}
