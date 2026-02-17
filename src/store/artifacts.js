const STORAGE_KEY = 'rb_artifacts'

export const getArtifacts = () => {
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : {}
}

export const saveArtifact = (step, artifact) => {
  const artifacts = getArtifacts()
  artifacts[`rb_step_${step}_artifact`] = artifact
  localStorage.setItem(STORAGE_KEY, JSON.stringify(artifacts))
}

export const hasArtifact = (step) => {
  const artifacts = getArtifacts()
  return !!artifacts[`rb_step_${step}_artifact`]
}

export const isStepUnlocked = (step) => {
  if (step === 1) return true
  return hasArtifact(step - 1)
}

export const saveProofData = (data) => {
  localStorage.setItem('rb_proof_data', JSON.stringify(data))
}

export const getProofData = () => {
  const data = localStorage.getItem('rb_proof_data')
  return data ? JSON.parse(data) : { lovableLink: '', githubLink: '', deployLink: '' }
}
