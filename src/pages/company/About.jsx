import { CardGrid, CtaSection, PageHero, SectionHeading } from '../../components/PageParts.jsx'

const values = [
  ['Listen first', 'We learn how your organisation actually works before we suggest how it should change.'],
  ['Make it clear', 'We turn complicated operations into systems people understand and want to use.'],
  ['Build to last', 'We choose sound architecture and write things down, so what we build can be maintained and extended.'],
  ['Stay accountable', 'We remain responsible for our work after launch, not only until the handover.'],
]

const workingWithUs = [
  ['Close to the people who use it', 'We design and test with the teams who will use the system every day, not only with the people who commission it.'],
  ['Progress you can see', 'Working software every two weeks and plain-language updates, so you always know where the work stands.'],
  ['A long-term partner', 'Most of our work continues well after launch, as the system grows with the organisation.'],
]

export default function About() {
  return (
    <>
      <PageHero
        section="Company"
        title="Better business starts with better thinking."
        intro="We are a team of builders, problem-solvers and curious minds working across Africa and around the world."
      />

      <section className="pg-section">
        <div className="page-shell pg-mission">
          <div className="about-stamp" aria-hidden="true">
            <span className="about-stamp__orbit" />
            <span className="about-stamp__text">BETTER<br />BY DESIGN</span>
            <span className="about-stamp__spark">✳</span>
          </div>
          <div>
            <p className="pg-label">Why HAWILI exists</p>
            <h2>To close the gap between how a business needs to operate and how its software lets it.</h2>
            <p>Too many organisations shape their work around the limits of their tools. HAWILI is a technology company that changes that: we build software, business systems and products that fit how the organisation really works, then stay to help them grow.</p>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--tint">
        <div className="page-shell">
          <SectionHeading title="What we value" note="The principles behind every decision we make with clients." />
          <CardGrid items={values} columns={4} numbered />
        </div>
      </section>

      <section className="pg-section">
        <div className="page-shell">
          <SectionHeading title="What working with us is like" />
          <CardGrid items={workingWithUs} />
        </div>
      </section>

      <CtaSection title="Work with HAWILI." text="Whether you have a clear brief or only a problem to describe, we would like to hear about it." label="Start a conversation" />
    </>
  )
}
