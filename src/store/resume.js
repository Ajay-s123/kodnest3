const STORAGE_KEY = 'resumeBuilderData'

export const sampleData = {
  personal: {
    name: 'Alex Johnson',
    email: 'alex.johnson@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA'
  },
  summary: 'Experienced software engineer with 5+ years building scalable web applications. Passionate about clean code and user experience. Led teams of 3-5 developers and improved system performance by 40%.',
  education: [
    {
      id: 1,
      school: 'Stanford University',
      degree: 'BS Computer Science',
      year: '2015-2019'
    }
  ],
  experience: [
    {
      id: 1,
      company: 'Tech Corp',
      role: 'Senior Software Engineer',
      duration: '2021-Present',
      description: 'Led development of core platform features serving 1M+ users. Improved API response time by 60% and reduced costs by $50k annually.'
    }
  ],
  projects: [
    {
      id: 1,
      title: 'AI Resume Builder',
      description: 'Built an intelligent resume builder with real-time ATS scoring. Achieved 95% user satisfaction rate.',
      techStack: ['React', 'Node.js', 'OpenAI'],
      liveUrl: 'https://resume-builder.com',
      githubUrl: 'https://github.com/user/resume-builder'
    },
    {
      id: 2,
      title: 'E-commerce Platform',
      description: 'Developed full-stack e-commerce solution handling 10k+ daily transactions.',
      techStack: ['React', 'Express', 'PostgreSQL'],
      liveUrl: '',
      githubUrl: 'https://github.com/user/ecommerce'
    }
  ],
  skills: {
    technical: ['JavaScript', 'React', 'Node.js', 'Python', 'PostgreSQL'],
    soft: ['Team Leadership', 'Communication', 'Problem Solving'],
    tools: ['Git', 'Docker', 'AWS', 'VS Code']
  },
  links: {
    github: 'github.com/alexjohnson',
    linkedin: 'linkedin.com/in/alexjohnson'
  }
}

export const getResumeData = () => {
  const data = localStorage.getItem(STORAGE_KEY)
  if (!data) {
    return {
      personal: { name: '', email: '', phone: '', location: '' },
      summary: '',
      education: [],
      experience: [],
      projects: [],
      skills: { technical: [], soft: [], tools: [] },
      links: { github: '', linkedin: '' }
    }
  }
  
  const parsed = JSON.parse(data)
  
  // Migrate old skills format to new format
  if (typeof parsed.skills === 'string') {
    parsed.skills = { technical: [], soft: [], tools: [] }
  }
  
  // Ensure skills object has all categories
  if (!parsed.skills.technical) parsed.skills.technical = []
  if (!parsed.skills.soft) parsed.skills.soft = []
  if (!parsed.skills.tools) parsed.skills.tools = []
  
  // Migrate old projects format
  if (parsed.projects && parsed.projects.length > 0) {
    parsed.projects = parsed.projects.map(p => ({
      id: p.id || Date.now() + Math.random(),
      title: p.title || p.name || '',
      description: p.description || '',
      techStack: p.techStack || (p.tech ? p.tech.split(',').map(t => t.trim()) : []),
      liveUrl: p.liveUrl || '',
      githubUrl: p.githubUrl || ''
    }))
  }
  
  return parsed
}

export const saveResumeData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}
