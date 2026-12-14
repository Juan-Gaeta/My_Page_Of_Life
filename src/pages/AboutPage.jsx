import PageSection from '../components/PageSection/PageSection'
import HeroVisual from '../components/HeroVisual/HeroVisual'
import profilePhoto from '../assets/profile_photo.webp'

function AboutPage() {
  return (
    <main className="home">
      <PageSection
        id="about-me"
        title="About Me"
        subtitle="A little about who I am and what I like."
      >
      <div className="about-intro-layout">
        <p>
          I enjoy learning web development, playing video games, and building things with React.
        </p>
        <HeroVisual
          image={profilePhoto}
          alt="Portrait of Carlos"
          caption="A little about me"
        />
      </div>
      </PageSection>
    </main>
  )
}

export default AboutPage
