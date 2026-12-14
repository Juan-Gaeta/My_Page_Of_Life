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
    </main>
  )
}

export default HomePage
