import { useState } from 'react'
import { saveArtifact } from '../../store/artifacts'
import { stepStyles } from './stepStyles'

export default function Ship({ setCompleted }) {
  const [artifact, setArtifact] = useState('')

  const handleUpload = () => {
    if (artifact.trim()) {
      saveArtifact(8, artifact)
      setCompleted(true)
    }
  }

  return (
    <div>
      <p style={stepStyles.description}>
        Ship your AI Resume Builder to production.
      </p>
      <textarea
        value={artifact}
        onChange={(e) => setArtifact(e.target.value)}
        placeholder="Upload your ship artifact..."
        style={stepStyles.textarea}
      />
      <button onClick={handleUpload} style={stepStyles.button}>
        Upload Artifact
      </button>
    </div>
  )
}
