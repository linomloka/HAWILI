import { Chooser, CtaSection, HubCards, PageHero, SectionHeading, SplitIntro, Timeline } from '../../components/PageParts.jsx'
import { linkFor } from '../../content/links.js'

const solutions = [
  {
    ...linkFor('/solutions/software-development'),
    text: 'Custom platforms for the work no off-the-shelf product covers: your pricing rules, logistics, approvals and field operations.',
    points: ['Web and mobile applications', 'APIs and integrations', 'Legacy modernisation'],
  },
  {
    ...linkFor('/solutions/business-systems'),
    text: 'Finance, inventory, procurement, sales and reporting connected into one system that every team works from.',
    points: ['One set of shared records', 'Planned data migration', 'Rollout in stages'],
  },
  {
    ...linkFor('/solutions/saas'),
    text: 'Software products your customers subscribe to, with tenancy, billing and operations designed in from the start.',
    points: ['Product and platform together', 'Launch roadmap', 'Operated after launch'],
  },
]

const chooserRows = [
  ['Our teams re-type the same information into different tools.', 'Business systems', '/solutions/business-systems'],
  ['We need software for a process that no product handles well.', 'Software development', '/solutions/software-development'],
  ['Our current system is old, fragile or holding us back.', 'Software development', '/solutions/software-development'],
  ['We want to sell software to other businesses.', 'SaaS', '/solutions/saas'],
  ['Leaders do not trust the numbers in our reports.', 'Business systems', '/solutions/business-systems'],
]

const engagement = [
  ['Discovery', 'We learn how your organisation works today and agree what success looks like.'],
  ['Design', 'Architecture, data model and key screens are agreed in writing before the build.'],
  ['Delivery', 'Working software in short increments, reviewed with you every two weeks.'],
  ['Stewardship', 'We stay on after launch to maintain, improve and extend what we built.'],
]

export default function SolutionsOverview() {
  return (
    <>
      <PageHero
        section="Solutions"
        title="Solutions built for real business change."
        intro="From custom software to connected business systems and SaaS products, HAWILI brings the right capability to the challenge in front of you."
      />

      <section className="pg-section">
        <SplitIntro label="What we solve" title="Three ways HAWILI changes how a business operates.">
          <p>Every organisation has a different starting point. Each solution combines engineering, systems thinking and delivery discipline, applied to a different kind of problem.</p>
        </SplitIntro>
        <div className="page-shell">
          <HubCards items={solutions} />
        </div>
      </section>

      <section className="pg-section pg-section--tint">
        <div className="page-shell">
          <SectionHeading title="Not sure where to start?" note="Find the statement that sounds most like your situation." />
          <Chooser rows={chooserRows} />
        </div>
      </section>

      <section className="pg-section pg-section--dark">
        <div className="page-shell">
          <SectionHeading title="Every engagement follows the same path" note="Whichever solution fits, the way we work with you stays consistent." />
          <Timeline steps={engagement} />
        </div>
      </section>

      <CtaSection title="Tell us what you are trying to change." text="Describe the problem in your own words. We will tell you which approach fits, and what it would take." />
    </>
  )
}
