import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', fontFamily: 'system-ui, sans-serif', background: '#0a0a0a', color: '#ededed' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>👋 Hello from Centaur Apps</h1>
      <p style={{ color: '#888', marginBottom: '2rem' }}>A simple React app deployed on Centaur</p>
      <button
        onClick={() => setCount(c => c + 1)}
        style={{ padding: '12px 24px', fontSize: '1.1rem', borderRadius: '8px', border: 'none', background: '#2563eb', color: 'white', cursor: 'pointer' }}
      >
        Count: {count}
      </button>
    </div>
  )
}

export default App
