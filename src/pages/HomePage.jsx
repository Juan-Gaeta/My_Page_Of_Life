import TypewriterText from '../components/TypewriterText/TypewriterText'

function HomePage() {
  return (
    <main className="home">
      <section className="hero-section">
        <div className="hero-layout">
          <div className="intro">
            <p className="intro-label">Hello, I'm</p>
            <TypewriterText text="Carlos" />
            <p className="intro-description">
              I'm learning React while building my personal website.
            </p>
          </div>
        </div>
      </section>

      <section className="more-info-section">
        <article className="site-purpose-card">
            <span className="site-purpose-icon" aria-hidden="true">
              <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
                <circle
                  cx="32"
                  cy="32"
                  r="20"
                  fill="none"
                  stroke="#f12d43"
                  strokeWidth="3"
                />
                <circle cx="32" cy="32" r="13" fill="none" stroke="#f12d43" strokeWidth="3" />
                <circle cx="32" cy="32" r="5" fill="#f12d43" />
                <path
                d="M32 32 L58 6 M47 6 H58 V17"
                fill="none"
                stroke="#f12d43"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                />
              </svg>
            </span>
            <div className="site-purpose-copy">
              <h2>Why I Built This Site</h2>
              <p>
                I wanted a space to <span className="site-purpose-highlight">showcase</span> what I’m learning, the projects I build,
                and a bit of my personality — a simple portfolio that grows with me.
              </p>
            </div>
          </article>
      </section>
    </main>
  )
}

export default HomePage
