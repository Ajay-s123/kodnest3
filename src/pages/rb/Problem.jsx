import { useState } from 'react'
import { saveArtifact } from '../../store/artifacts'
import { stepStyles } from './stepStyles'

export default function Problem({ setCompleted }) {
  const [artifact, setArtifact] = useState('')

  const handleUpload = () => {
    if (artifact.trim()) {
      saveArtifact(1, artifact)
      setCompleted(true)
    }
  }

  return (
    <div>
      <p style={stepStyles.description}>
        Define the problem your AI Resume Builder will solve.
      </p>
      <textarea
        value={artifact}
        onChange={(e) => setArtifact(e.target.value)}
        placeholder="Upload your problem statement artifact..."
        style={stepStyles.textarea}
      />
      <button onClick={handleUpload} style={stepStyles.button}>
        Upload Artifact
      </button>
    </div>
  )
}
