import PageSection from '../components/PageSection/PageSection'

function AboutPage() {
  return (
    <main className="home">
      <PageSection
        id="about-me"
        title="About Me"
        subtitle="A little about who I am and what I like."
      >
        <p>
          I enjoy learning web development, playing video games, and building things with React.
        </p>
      </PageSection>
    </main>
  )
}

export default AboutPage
