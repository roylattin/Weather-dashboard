import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    setMessage('Weather Dashboard is working!')
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">Weather Dashboard</h1>
        <p className="app-subtitle">Testing - {message}</p>
      </header>
      
      <main className="main-content">
        <div style={{
          background: 'rgba(255, 255, 255, 0.9)',
          padding: '2rem',
          borderRadius: '20px',
          textAlign: 'center'
        }}>
          <h2>🌤️ App Status: Running!</h2>
          <p>If you see this, the app is working.</p>
          <button 
            onClick={() => setMessage('Button clicked!')}
            style={{
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '25px',
              marginTop: '1rem',
              cursor: 'pointer'
            }}
          >
            Test Button
          </button>
        </div>
      </main>
    </div>
  )
}

export default App