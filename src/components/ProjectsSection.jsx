import { useState } from 'react'

export default function ProjectsSection({ projects, onChange }) {
  const [expanded, setExpanded] = useState({})
  const [techInputs, setTechInputs] = useState({})

  const addProject = () => {
    const newProject = {
      id: Date.now(),
      title: '',
      description: '',
      techStack: [],
      liveUrl: '',
      githubUrl: ''
    }
    onChange([...projects, newProject])
    setExpanded({ ...expanded, [newProject.id]: true })
  }

  const updateProject = (id, field, value) => {
    onChange(projects.map(p => p.id === id ? { ...p, [field]: value } : p))
  }

  const removeProject = (id) => {
    onChange(projects.filter(p => p.id !== id))
    const newExpanded = { ...expanded }
    delete newExpanded[id]
    setExpanded(newExpanded)
  }

  const toggleExpanded = (id) => {
    setExpanded({ ...expanded, [id]: !expanded[id] })
  }

  const addTech = (projectId, value) => {
    if (!value.trim()) return
    const project = projects.find(p => p.id === projectId)
    updateProject(projectId, 'techStack', [...project.techStack, value.trim()])
    setTechInputs({ ...techInputs, [projectId]: '' })
  }

  const removeTech = (projectId, index) => {
    const project = projects.find(p => p.id === projectId)
    updateProject(projectId, 'techStack', project.techStack.filter((_, i) => i !== index))
  }

  const handleTechKeyDown = (projectId, e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addTech(projectId, techInputs[projectId] || '')
    }
  }

  return (
    <div>
      {projects.map(proj => (
        <div key={proj.id} className="project-accordion">
          <div className="project-header" onClick={() => toggleExpanded(proj.id)}>
            <span className="project-title-display">
              {proj.title || 'Untitled Project'}
            </span>
            <span>{expanded[proj.id] ? '\u25BC' : '\u25B6'}</span>
          </div>
          {expanded[proj.id] && (
            <div className="project-content">
              <div className="form-group">
                <label>Project Title</label>
                <input
                  value={proj.title}
                  onChange={(e) => updateProject(proj.id, 'title', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  value={proj.description}
                  onChange={(e) => updateProject(proj.id, 'description', e.target.value.slice(0, 200))}
                  maxLength={200}
                />
                <div className={`char-counter ${proj.description.length >= 200 ? 'warning' : ''}`}>
                  {proj.description.length}/200
                </div>
              </div>
              <div className="form-group">
                <label>Tech Stack</label>
                <div className="tag-input-container">
                  {proj.techStack.map((tech, i) => (
                    <div key={i} className="tag-chip">
                      {tech}
                      <button
                        className="tag-chip-remove"
                        onClick={() => removeTech(proj.id, i)}
                        type="button"
                      >
                        \u00D7
                      </button>
                    </div>
                  ))}
                  <input
                    className="tag-input"
                    value={techInputs[proj.id] || ''}
                    onChange={(e) => setTechInputs({ ...techInputs, [proj.id]: e.target.value })}
                    onKeyDown={(e) => handleTechKeyDown(proj.id, e)}
                    placeholder="Type and press Enter"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Live URL (optional)</label>
                <input
                  value={proj.liveUrl}
                  onChange={(e) => updateProject(proj.id, 'liveUrl', e.target.value)}
                  placeholder="https://..."
                />
              </div>
              <div className="form-group">
                <label>GitHub URL (optional)</label>
                <input
                  value={proj.githubUrl}
                  onChange={(e) => updateProject(proj.id, 'githubUrl', e.target.value)}
                  placeholder="https://github.com/..."
                />
              </div>
              <button className="btn btn-secondary" onClick={() => removeProject(proj.id)} type="button">
                Delete Project
              </button>
            </div>
          )}
        </div>
      ))}
      <button className="btn btn-primary" onClick={addProject} type="button">
        Add Project
      </button>
    </div>
  )
}
