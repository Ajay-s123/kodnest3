import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#F7F6F3',
      padding: '40px'
    }}>
      <h1 style={{
        fontFamily: 'Georgia, serif',
        fontSize: '3.5rem',
        marginBottom: '40px',
        color: '#2a2a2a',
        textAlign: 'center',
        letterSpacing: '0.02em'
      }}>
        Build a Resume That Gets Read.
      </h1>
      <button
        onClick={() => navigate('/builder')}
        style={{
          padding: '16px 64px',
          background: '#8B0000',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          fontSize: '1.1rem',
          fontWeight: '600',
          cursor: 'pointer'
        }}
      >
        Start Building
      </button>
    </div>
  )
}
