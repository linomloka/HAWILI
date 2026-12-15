import { CardGrid, Checklist, CtaSection, FaqSection, PageHero, RelatedLinks, SectionHeading, SplitIntro, Timeline } from '../../components/PageParts.jsx'
import { othersIn, solutionLinks } from '../../content/links.js'

const engagementModels = [
  ['Dedicated product team', 'A HAWILI team of engineers, a designer and a delivery lead works on your platform full time, with a shared roadmap and fortnightly reviews.', 'Best for long-running platforms'],
  ['Scoped project', 'A defined first release with an agreed scope, plan and budget, delivered in increments you can review as they land.', 'Best for a clear, bounded need'],
  ['Team extension', 'HAWILI engineers join your in-house team, follow your practices and strengthen the areas where you need more capacity.', 'Best when you already have a team'],
]

const capabilities = [
  ['Web applications', 'Customer portals, operational dashboards and internal tools on a maintainable, well-tested foundation.'],
  ['Mobile applications', 'Field, sales and customer apps that keep working on real devices and weak connections.'],
  ['APIs and integrations', 'Documented services that connect your systems, your partners and the products you build next.'],
  ['Legacy modernisation', 'Replacing old systems step by step, without stopping the operation that depends on them.'],
]

const phases = [
  ['Discovery', 'We study the workflow the software must carry, interview the people who will use it and map the systems around it.', 'Agreed scope and release plan'],
  ['Architecture and design', 'We design the data model, system boundaries and interfaces, and prototype the key screens with your users.', 'Written architecture and approved designs'],
  ['Build in increments', 'Working software every two weeks, demonstrated to you and tested automatically on every change.', 'Releasable software at every review'],
  ['Launch', 'A planned release with monitoring in place, data migrated and the people who use it trained.', 'Live system and trained users'],
  ['Stewardship', 'Maintenance, security updates, performance work and the next features on the roadmap.', 'A system that keeps improving'],
]

const deliverables = [
  'Full source code in your own repository',
  'Architecture and decision records',
  'Automated test suite',
  'Deployment pipeline and environments',
  'Interface documentation for every API',
  'Runbooks and a handover session for your team',
]

const faqs = [
  ['Who owns the code?', 'You do. Source code, infrastructure accounts and documentation are yours from the first commit.'],
  ['Can you work with our in-house developers?', 'Yes. Choose team extension, or a dedicated team that works alongside yours with a structured handover.'],
  ['How do you estimate cost?', 'After discovery we give a scoped plan for the first release, broken into increments, so you can see what each stage delivers before committing to it.'],
  ['What happens after launch?', 'Most clients keep us on for stewardship. If you prefer to run it yourselves, we hand over with documentation and support.'],
]

export default function SoftwareDevelopment() {
  return (
    <>
      <PageHero
        section="Solutions"
        title="Custom software, engineered like a product."
        intro="HAWILI designs, builds and maintains the systems your business cannot buy off the shelf: pricing logic, logistics rules, approvals and field operations."
      />

      <section className="pg-section">
        <SplitIntro label="How HAWILI provides it" title="Three ways to work with us.">
          <p>Every engagement starts with discovery. After that, we shape the team around what your platform needs and how your organisation already works.</p>
        </SplitIntro>
        <div className="page-shell">
          <CardGrid items={engagementModels} />
        </div>
      </section>

      <section className="pg-section pg-section--tint">
        <div className="page-shell">
          <SectionHeading title="What we build" note="The kinds of software we take responsibility for." />
          <CardGrid items={capabilities} columns={4} numbered />
        </div>
      </section>

      <section className="pg-section pg-section--dark">
        <div className="page-shell">
          <SectionHeading title="From first conversation to long-term stewardship" />
          <Timeline steps={phases} />
        </div>
      </section>

      <section className="pg-section">
        <Checklist title="What you receive" note="Software you own and can run without us, not a black box." items={deliverables} />
      </section>

      <FaqSection faqs={faqs} />
      <RelatedLinks links={othersIn(solutionLinks, '/solutions/software-development')} />
      <CtaSection title="Discuss your platform with us." label="Start with discovery" />
    </>
  )
}
