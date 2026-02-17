import { useState } from 'react'
import { saveArtifact } from '../../store/artifacts'
import { stepStyles } from './stepStyles'

export default function HLD({ setCompleted }) {
  const [artifact, setArtifact] = useState('')

  const handleUpload = () => {
    if (artifact.trim()) {
      saveArtifact(4, artifact)
      setCompleted(true)
    }
  }

  return (
    <div>
      <p style={stepStyles.description}>
        Create the High-Level Design for your AI Resume Builder.
      </p>
      <textarea
        value={artifact}
        onChange={(e) => setArtifact(e.target.value)}
        placeholder="Upload your HLD artifact..."
        style={stepStyles.textarea}
      />
      <button onClick={handleUpload} style={stepStyles.button}>
        Upload Artifact
      </button>
    </div>
  )
}
