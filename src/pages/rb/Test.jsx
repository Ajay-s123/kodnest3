import { useState } from 'react'
import { saveArtifact } from '../../store/artifacts'
import { stepStyles } from './stepStyles'

export default function Test({ setCompleted }) {
  const [artifact, setArtifact] = useState('')

  const handleUpload = () => {
    if (artifact.trim()) {
      saveArtifact(7, artifact)
      setCompleted(true)
    }
  }

  return (
    <div>
      <p style={stepStyles.description}>
        Test your AI Resume Builder application.
      </p>
      <textarea
        value={artifact}
        onChange={(e) => setArtifact(e.target.value)}
        placeholder="Upload your test artifact..."
        style={stepStyles.textarea}
      />
      <button onClick={handleUpload} style={stepStyles.button}>
        Upload Artifact
      </button>
    </div>
  )
}
