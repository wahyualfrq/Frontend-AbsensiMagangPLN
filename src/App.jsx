import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [copied, setCopied] = useState(false)

  const copyCommand = (cmd) => {
    navigator.clipboard.writeText(cmd)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="app-container">
      {/* Background ambient glow */}
      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>

      <header className="app-header">
        <div className="logo-badge">
          <a href="https://vite.dev" target="_blank" rel="noreferrer">
            <img src={viteLogo} className="logo vite" alt="Vite logo" />
          </a>
          <span className="plus-sign">+</span>
          <a href="https://react.dev" target="_blank" rel="noreferrer">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>

        <div className="tagline">
          <span className="badge">Project React Kosongan</span>
          <h1>Absensi Magang</h1>
          <p className="description">
            Project React 19 + Vite siap pakai! Mulai bangun aplikasi Anda dengan mengedit <code>src/App.jsx</code>.
          </p>
        </div>
      </header>

      <main className="app-main">
        {/* Interactive Demo Card */}
        <div className="card counter-card">
          <h2 className="card-title">⚡ Interactive State Demo</h2>
          <div className="counter-display">
            <span className="count-number">{count}</span>
          </div>
          <div className="counter-actions">
            <button className="btn btn-secondary" onClick={() => setCount(c => c - 1)}>-</button>
            <button className="btn btn-primary" onClick={() => setCount(c => c + 1)}>Tambah (+1)</button>
            <button className="btn btn-outline" onClick={() => setCount(0)}>Reset</button>
          </div>
        </div>

        {/* Quick Start Commands */}
        <div className="card code-card">
          <div className="card-header-row">
            <h2 className="card-title">🚀 Quick Commands</h2>
            <button 
              className={`copy-btn ${copied ? 'copied' : ''}`}
              onClick={() => copyCommand('npm run dev')}
            >
              {copied ? '✓ Copied!' : 'Copy npm run dev'}
            </button>
          </div>
          <div className="code-block">
            <pre>
              <code>
                <span className="comment"># Jalankan server pengembangan</span>{"\n"}
                <span className="cmd">npm run dev</span>{"\n\n"}
                <span className="comment"># Build untuk produksi</span>{"\n"}
                <span className="cmd">npm run build</span>
              </code>
            </pre>
          </div>
        </div>

        {/* Features Grid */}
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">⚛️</div>
            <h3>React 19</h3>
            <p>Fitur React terbaru dengan Performa tinggi & JSX Modern.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">⚡</div>
            <h3>Vite 8 HMR</h3>
            <p>Bundler kilat dengan Instant Hot Module Replacement.</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🎨</div>
            <h3>Modern CSS</h3>
            <p>Sistem desain bersih, glassmorphism & responsive typography.</p>
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <p>Siap untuk mengembangkan fitur <strong>Absensi Magang</strong> 🚀</p>
      </footer>
    </div>
  )
}

export default App
