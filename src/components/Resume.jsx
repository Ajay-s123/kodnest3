export default function Resume({ data, template, color = 'hsl(168, 60%, 40%)' }) {
  const getTemplateStyles = () => {
    switch (template) {
      case 'Modern':
        return {
          container: { fontFamily: 'system-ui, sans-serif', display: 'flex', gap: '16px' },
          sidebar: { width: '35%', background: color, color: '#fff', padding: '16px', borderRadius: '4px' },
          main: { flex: 1 },
          header: { textAlign: 'left', paddingBottom: '16px', marginBottom: '16px' },
          name: { fontSize: '2rem', fontWeight: '700', marginBottom: '8px', color: '#fff' },
          sectionTitle: { fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px', color: color, borderLeft: `3px solid ${color}`, paddingLeft: '8px' }
        }
      case 'Minimal':
        return {
          container: { fontFamily: 'system-ui, sans-serif' },
          header: { textAlign: 'center', borderBottom: 'none', paddingBottom: '24px', marginBottom: '32px' },
          name: { fontSize: '1.75rem', fontWeight: '400', marginBottom: '8px', letterSpacing: '0.05em', color: color },
          sectionTitle: { fontSize: '0.8rem', fontWeight: '400', textTransform: 'lowercase', letterSpacing: '0.02em', marginBottom: '16px', fontStyle: 'italic', color: color }
        }
      default: // Classic
        return {
          container: { fontFamily: 'Georgia, serif' },
          header: { textAlign: 'center', borderBottom: `2px solid ${color}`, paddingBottom: '16px', marginBottom: '24px' },
          name: { fontSize: '2rem', fontWeight: '600', marginBottom: '8px', color: color },
          sectionTitle: { fontSize: '0.75rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', color: color, borderBottom: `1px solid ${color}`, paddingBottom: '4px' }
        }
    }
  }

  const styles = getTemplateStyles()

  // Modern template has different structure
  if (template === 'Modern') {
    return (
      <div style={{ fontSize: '0.85rem', lineHeight: '1.6', ...styles.container }} className="resume-content">
        <div style={styles.sidebar}>
          {data.personal.name && (
            <div style={{ ...styles.header }}>
              <div style={{ ...styles.name }}>
                {data.personal.name}
              </div>
              <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>
                {data.personal.email && <div>{data.personal.email}</div>}
                {data.personal.phone && <div>{data.personal.phone}</div>}
                {data.personal.location && <div>{data.personal.location}</div>}
              </div>
            </div>
          )}

          {(data.skills.technical?.length > 0 || data.skills.soft?.length > 0 || data.skills.tools?.length > 0) && (
            <div style={{ marginBottom: '24px' }} className="resume-section">
              <div style={{ fontSize: '0.85rem', fontWeight: '700', marginBottom: '12px', color: '#fff', textTransform: 'uppercase' }}>Skills</div>
              {data.skills.technical?.length > 0 && (
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: '600', marginBottom: '6px', opacity: 0.9 }}>Technical</div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>{data.skills.technical.join(', ')}</div>
                </div>
              )}
              {data.skills.soft?.length > 0 && (
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: '600', marginBottom: '6px', opacity: 0.9 }}>Soft Skills</div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>{data.skills.soft.join(', ')}</div>
                </div>
              )}
              {data.skills.tools?.length > 0 && (
                <div style={{ marginBottom: '12px' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: '600', marginBottom: '6px', opacity: 0.9 }}>Tools</div>
                  <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>{data.skills.tools.join(', ')}</div>
                </div>
              )}
            </div>
          )}

          {(data.links.github || data.links.linkedin) && (
            <div style={{ marginBottom: '24px' }} className="resume-section">
              <div style={{ fontSize: '0.85rem', fontWeight: '700', marginBottom: '12px', color: '#fff', textTransform: 'uppercase' }}>Links</div>
              <div style={{ fontSize: '0.75rem', opacity: 0.85 }}>
                {data.links.github && <div>{data.links.github}</div>}
                {data.links.linkedin && <div>{data.links.linkedin}</div>}
              </div>
            </div>
          )}
        </div>

        <div style={styles.main}>
          {data.summary && (
            <div style={{ marginBottom: '24px' }} className="resume-section">
              <div style={{ ...styles.sectionTitle }}>Summary</div>
              <div style={{ color: '#2a2a2a' }}>{data.summary}</div>
            </div>
          )}

          {data.experience.length > 0 && data.experience.some(e => e.role || e.company) && (
            <div style={{ marginBottom: '24px' }} className="resume-section">
              <div style={{ ...styles.sectionTitle }}>Experience</div>
              {data.experience.filter(e => e.role || e.company).map(exp => (
                <div key={exp.id} style={{ marginBottom: '16px' }} className="resume-entry">
                  {exp.role && <div style={{ fontWeight: '600' }}>{exp.role}</div>}
                  <div style={{ color: '#6a6a6a', fontSize: '0.8rem' }}>
                    {exp.company && <span>{exp.company}</span>}
                    {exp.duration && <span> • {exp.duration}</span>}
                  </div>
                  {exp.description && <div style={{ marginTop: '4px' }}>{exp.description}</div>}
                </div>
              ))}
            </div>
          )}

          {data.projects.length > 0 && data.projects.some(p => p.title) && (
            <div style={{ marginBottom: '24px' }} className="resume-section">
              <div style={{ ...styles.sectionTitle }}>Projects</div>
              {data.projects.filter(p => p.title).map(proj => (
                <div key={proj.id} style={{ marginBottom: '16px' }} className="resume-entry">
                  <div style={{ fontWeight: '600' }}>{proj.title}</div>
                  {proj.description && <div style={{ marginTop: '4px' }}>{proj.description}</div>}
                  {proj.techStack && proj.techStack.length > 0 && (
                    <div style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                      {proj.techStack.map((tech, i) => (
                        <span key={i} style={{
                          padding: '4px 10px',
                          background: '#f0f0f0',
                          border: '1px solid #d0d0d0',
                          borderRadius: '12px',
                          fontSize: '0.75rem',
                          color: '#2a2a2a'
                        }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  {(proj.liveUrl || proj.githubUrl) && (
                    <div style={{ marginTop: '8px', fontSize: '0.75rem', color: '#6a6a6a' }}>
                      {proj.liveUrl && <span>🔗 Live</span>}
                      {proj.liveUrl && proj.githubUrl && <span> • </span>}
                      {proj.githubUrl && <span>💻 GitHub</span>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {data.education.length > 0 && data.education.some(e => e.degree || e.school) && (
            <div style={{ marginBottom: '24px' }} className="resume-section">
              <div style={{ ...styles.sectionTitle }}>Education</div>
              {data.education.filter(e => e.degree || e.school).map(edu => (
                <div key={edu.id} style={{ marginBottom: '16px' }} className="resume-entry">
                  {edu.degree && <div style={{ fontWeight: '600' }}>{edu.degree}</div>}
                  <div style={{ color: '#6a6a6a', fontSize: '0.8rem' }}>
                    {edu.school && <span>{edu.school}</span>}
                    {edu.year && <span> • {edu.year}</span>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  // Classic and Minimal templates (single column)
  return (
    <div style={{ fontSize: '0.85rem', lineHeight: '1.6', ...styles.container }} className="resume-content">
      {data.personal.name && (
        <div style={{ ...styles.header }}>
          <div style={{ ...styles.name }}>
            {data.personal.name}
          </div>
          <div style={{ color: '#6a6a6a', fontSize: '0.8rem' }}>
            {data.personal.email && <span>{data.personal.email}</span>}
            {data.personal.phone && <span> • {data.personal.phone}</span>}
            {data.personal.location && <span> • {data.personal.location}</span>}
          </div>
        </div>
      )}

      {data.summary && (
        <div style={{ marginBottom: '24px' }} className="resume-section">
          <div style={{ ...styles.sectionTitle }}>Summary</div>
          <div style={{ color: '#2a2a2a' }}>{data.summary}</div>
        </div>
      )}

      {data.experience.length > 0 && data.experience.some(e => e.role || e.company) && (
        <div style={{ marginBottom: '24px' }} className="resume-section">
          <div style={{ ...styles.sectionTitle }}>Experience</div>
          {data.experience.filter(e => e.role || e.company).map(exp => (
            <div key={exp.id} style={{ marginBottom: '16px' }} className="resume-entry">
              {exp.role && <div style={{ fontWeight: '600' }}>{exp.role}</div>}
              <div style={{ color: '#6a6a6a', fontSize: '0.8rem' }}>
                {exp.company && <span>{exp.company}</span>}
                {exp.duration && <span> • {exp.duration}</span>}
              </div>
              {exp.description && <div style={{ marginTop: '4px' }}>{exp.description}</div>}
            </div>
          ))}
        </div>
      )}

      {data.projects.length > 0 && data.projects.some(p => p.title) && (
        <div style={{ marginBottom: '24px' }} className="resume-section">
          <div style={{ ...styles.sectionTitle }}>Projects</div>
          {data.projects.filter(p => p.title).map(proj => (
            <div key={proj.id} style={{ marginBottom: '16px' }} className="resume-entry">
              <div style={{ fontWeight: '600' }}>{proj.title}</div>
              {proj.description && <div style={{ marginTop: '4px' }}>{proj.description}</div>}
              {proj.techStack && proj.techStack.length > 0 && (
                <div style={{ marginTop: '8px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {proj.techStack.map((tech, i) => (
                    <span key={i} style={{
                      padding: '4px 10px',
                      background: '#f0f0f0',
                      border: '1px solid #d0d0d0',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      color: '#2a2a2a'
                    }}>
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              {(proj.liveUrl || proj.githubUrl) && (
                <div style={{ marginTop: '8px', fontSize: '0.75rem', color: '#6a6a6a' }}>
                  {proj.liveUrl && <span>🔗 Live</span>}
                  {proj.liveUrl && proj.githubUrl && <span> • </span>}
                  {proj.githubUrl && <span>💻 GitHub</span>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {data.education.length > 0 && data.education.some(e => e.degree || e.school) && (
        <div style={{ marginBottom: '24px' }} className="resume-section">
          <div style={{ ...styles.sectionTitle }}>Education</div>
          {data.education.filter(e => e.degree || e.school).map(edu => (
            <div key={edu.id} style={{ marginBottom: '16px' }} className="resume-entry">
              {edu.degree && <div style={{ fontWeight: '600' }}>{edu.degree}</div>}
              <div style={{ color: '#6a6a6a', fontSize: '0.8rem' }}>
                {edu.school && <span>{edu.school}</span>}
                {edu.year && <span> • {edu.year}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {(data.skills.technical?.length > 0 || data.skills.soft?.length > 0 || data.skills.tools?.length > 0) && (
        <div style={{ marginBottom: '24px' }} className="resume-section">
          <div style={{ ...styles.sectionTitle }}>Skills</div>
          {data.skills.technical?.length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: '600', marginBottom: '6px', color: '#6a6a6a' }}>Technical Skills</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {data.skills.technical.map((skill, i) => (
                  <span key={i} style={{
                    padding: '4px 10px',
                    background: '#f0f0f0',
                    border: '1px solid #d0d0d0',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    color: '#2a2a2a'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
          {data.skills.soft?.length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: '600', marginBottom: '6px', color: '#6a6a6a' }}>Soft Skills</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {data.skills.soft.map((skill, i) => (
                  <span key={i} style={{
                    padding: '4px 10px',
                    background: '#f0f0f0',
                    border: '1px solid #d0d0d0',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    color: '#2a2a2a'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
          {data.skills.tools?.length > 0 && (
            <div style={{ marginBottom: '12px' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: '600', marginBottom: '6px', color: '#6a6a6a' }}>Tools & Technologies</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {data.skills.tools.map((skill, i) => (
                  <span key={i} style={{
                    padding: '4px 10px',
                    background: '#f0f0f0',
                    border: '1px solid #d0d0d0',
                    borderRadius: '12px',
                    fontSize: '0.75rem',
                    color: '#2a2a2a'
                  }}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {(data.links.github || data.links.linkedin) && (
        <div style={{ marginBottom: '24px' }} className="resume-section">
          <div style={{ ...styles.sectionTitle }}>Links</div>
          <div style={{ fontSize: '0.8rem' }}>
            {data.links.github && <div>{data.links.github}</div>}
            {data.links.linkedin && <div>{data.links.linkedin}</div>}
          </div>
        </div>
      )}
    </div>
  )
}
