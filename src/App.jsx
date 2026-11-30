import { useState } from 'react'
import './App.css'

function App() {
  const [imgError, setImgError] = useState(false)
  const [copied, setCopied] = useState(false)

  const email = 'eric.medrano.jr@adamson.edu.ph'

  const handleCopyEmail = async (e) => {
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <div className="soc-app">
      {/* Layered Crimson SOC Background */}
      <div className="soc-bg" aria-hidden="true">
        <div className="soc-grid" />
        <div className="soc-radar" />
        <div className="soc-scanline" />
        <div className="soc-glow soc-glow-top" />
        <div className="soc-glow soc-glow-bottom" />
      </div>

      {/* Top SOC Navigation Bar */}
      <header className="soc-header">
        <a href="#home" className="soc-brand">
          <span className="status-dot" />
          <span>SOC // ERIC.MEDRANO</span>
        </a>

        <nav className="soc-nav" aria-label="Primary Navigation">
          <a href="#home">01. Home</a>
          <a href="#education">02. Education</a>
          <a href="#about">03. About</a>
          <a href="#skills">04. Skills</a>
          <a href="#contact">05. Contact</a>
        </nav>
      </header>

      <main className="soc-main">
        
        <section id="home" className="soc-section hero-section">
          <div className="soc-panel hero-panel">
            <div className="panel-topbar">
              <span className="terminal-tag">SYS.IDENTITY // ACTIVE</span>
              <span className="node-tag">NODE: ITC-LEC-FINAL</span>
            </div>

            <div className="hero-content">
              <div className="avatar-frame">
                {!imgError ? (
                  <img
                    src="/avatar.jpg"
                    alt="Eric Medrano Jr. avatar"
                    className="avatar-img"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="avatar-fallback">EM</div>
                )}
                <span className="avatar-ring" />
              </div>

              <div className="hero-text">
                <p className="eyebrow">CRIMSON TELEMETRY PROFILE</p>
                <h1 className="hero-title">Eric Medrano Jr.</h1>
                <p className="hero-role">
                  BSIT Student &bull; Adamson University
                </p>
                <p className="hero-welcome">
                  Welcome to my page, this is for my final project in ITC Lec.
                </p>
                <div className="hero-actions">
                  <a href="#about" className="btn-crimson">
                    Inspect Profile
                  </a>
                  <a href="#contact" className="btn-ghost">
                    Open Comms
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        
        <section id="education" className="soc-section">
          <div className="section-heading">
            <span className="section-index">02 // ACADEMIC RECORD</span>
            <h2>Educational Background</h2>
          </div>

          <div className="soc-panel edu-card">
            <div className="panel-topbar">
              <span className="terminal-tag">INSTITUTION.VERIFIED</span>
              <span className="node-tag">STATUS: ENROLLED</span>
            </div>
            <h3>Bachelor of Science in Information Technology (BSIT)</h3>
            <p className="edu-school">Adamson University</p>
            <p className="edu-desc">
              Currently pursuing a BSIT degree at Adamson University, building
              foundational knowledge in computing, programming, and information
              systems for ITC Lec coursework.
            </p>
          </div>
        </section>

        
        <section id="about" className="soc-section">
          <div className="section-heading">
            <span className="section-index">03 // OPERATOR LOG</span>
            <h2>About Me</h2>
          </div>

          <div className="soc-panel">
            <div className="panel-topbar">
              <span className="terminal-tag">INTERESTS &amp; HOBBIES</span>
              <span className="node-tag">OFF-DUTY ROUTINE</span>
            </div>
            <p className="about-lead">
              When I&apos;m away from coursework and screens, here&apos;s what I
              enjoy spending my downtime on:
            </p>
            <ul className="hobby-list">
              <li>Playing video games</li>
              <li>Napping</li>
              <li>Taking walks</li>
              <li>Eating sweets</li>
              <li>Figure / merch collecting</li>
            </ul>
          </div>
        </section>

        
        <section id="skills" className="soc-section">
          <div className="section-heading">
            <span className="section-index">04 // CAPABILITIES</span>
            <h2>Skills</h2>
          </div>

          <div className="soc-panel">
            <div className="panel-topbar">
              <span className="terminal-tag">TECHNICAL STACK</span>
              <span className="node-tag">FIELD EXPERIENCE</span>
            </div>
            <p className="skills-summary">
              I have experience with <strong>C#</strong> and{' '}
              <strong>Python</strong> so far, as well as{' '}
              <strong>installing mods and such</strong>.
            </p>
            <div className="chip-row">
              <span className="soc-chip">C#</span>
              <span className="soc-chip">Python</span>
              <span className="soc-chip">Installing Mods &amp; Tweaks</span>
            </div>
          </div>
        </section>

        
        <section id="contact" className="soc-section">
          <div className="section-heading">
            <span className="section-index">05 // DIRECT CHANNEL</span>
            <h2>Contact</h2>
          </div>

          <div className="soc-panel contact-panel">
            <div className="panel-topbar">
              <span className="terminal-tag">MAIL RELAY</span>
              <span className="node-tag">ADAMSON UNIVERSITY</span>
            </div>
            <p className="contact-text">
              Reach out directly via my Adamson University email address:
            </p>
            <div className="contact-box">
              <a href={`mailto:${email}`} className="email-link">
                {email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="btn-crimson"
              >
                {copied ? 'Copied!' : 'Copy Email'}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="soc-footer">
        <p>ITC LEC FINAL PROJECT &bull; ERIC MEDRANO JR.</p>
      </footer>
    </div>
  )
}

export default App