import { useState } from 'react'
import { saveArtifact } from '../../store/artifacts'
import { stepStyles } from './stepStyles'

export default function Market({ setCompleted }) {
  const [artifact, setArtifact] = useState('')

  const handleUpload = () => {
    if (artifact.trim()) {
      saveArtifact(2, artifact)
      setCompleted(true)
    }
  }

  return (
    <div>
      <p style={stepStyles.description}>
        Analyze the market for AI Resume Builder solutions.
      </p>
      <textarea
        value={artifact}
        onChange={(e) => setArtifact(e.target.value)}
        placeholder="Upload your market analysis artifact..."
        style={stepStyles.textarea}
      />
      <button onClick={handleUpload} style={stepStyles.button}>
        Upload Artifact
      </button>
    </div>
  )
}
