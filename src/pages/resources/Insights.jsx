import { CtaSection, PageHero, RelatedLinks, SectionHeading } from '../../components/PageParts.jsx'
import { insightStories } from '../../content/insights.js'
import { othersIn, resourceLinks } from '../../content/links.js'

export default function Insights() {
  return (
    <>
      <PageHero
        section="Resources"
        title="Ideas for what is possible next."
        intro="Perspectives on business systems, software architecture, automation and the practical side of transformation, from the HAWILI team."
      />

      <section className="pg-section">
        <div className="page-shell">
          <SectionHeading title="Latest insights" note={`${insightStories.length} articles`} />
          <div className="pg-library">
            {insightStories.map((story) => (
              <article key={story.id} className="pg-library__card" style={{ '--card-tint': story.backgroundColor }}>
                <div className="pg-library__meta"><span>{story.category}</span><time>{story.date}</time></div>
                <h3>{story.title}</h3>
                <p>{story.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <RelatedLinks title="More resources" links={othersIn(resourceLinks, '/resources/insights')} />
      <CtaSection title="Have a question we should write about?" text="Tell us what you are working through. The best articles start with a real problem." label="Suggest a topic" />
    </>
  )
}
