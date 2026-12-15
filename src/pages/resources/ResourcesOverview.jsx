import { CtaSection, HubCards, PageHero, SectionHeading, SplitIntro } from '../../components/PageParts.jsx'
import { insightStories } from '../../content/insights.js'
import { resourceLinks } from '../../content/links.js'

// Update a status to 'Available' once that section has published content.
const statusByHref = {
  '/resources/insights': 'Available',
  '/resources/case-studies': 'In preparation',
  '/resources/documentation': 'In preparation',
  '/resources/guides': 'In preparation',
}

const resources = resourceLinks.map((link) => ({ ...link, status: statusByHref[link.href] }))

export default function ResourcesOverview() {
  return (
    <>
      <PageHero
        section="Resources"
        title="Resources for teams building what's next."
        intro="Insights, case studies, documentation and practical guides to help you plan and deliver better technology."
      />

      <section className="pg-section">
        <SplitIntro label="What you will find" title="What we learn from building real systems, shared.">
          <p>Perspectives for leaders, delivery stories with the reasoning left in, and practical guidance for the teams doing the work.</p>
        </SplitIntro>
        <div className="page-shell">
          <HubCards items={resources} />
        </div>
      </section>

      <section className="pg-section pg-section--tint">
        <div className="page-shell">
          <SectionHeading title="Latest insights" note="Recent thinking from the HAWILI team." />
          <div className="pg-library">
            {insightStories.map((story) => (
              <a key={story.id} href="/resources/insights" className="pg-library__card pg-library__card--link" style={{ '--card-tint': story.backgroundColor }}>
                <div className="pg-library__meta"><span>{story.category}</span><time>{story.date}</time></div>
                <h3>{story.title}</h3>
                <p>{story.description}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaSection title="Looking for something specific?" text="If you cannot find what you need, ask us. We are glad to share what we know." label="Ask a question" />
    </>
  )
}
