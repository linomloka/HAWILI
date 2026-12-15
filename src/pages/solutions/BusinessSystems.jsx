import { CardGrid, CtaSection, FaqSection, PageHero, RelatedLinks, SectionHeading, SplitIntro, Timeline } from '../../components/PageParts.jsx'
import { othersIn, solutionLinks } from '../../content/links.js'

// Modules shown around the shared records in the system map.
const modulesAbove = [
  ['Finance', 'Ledger, invoicing, payables and receivables'],
  ['Sales', 'Quotes, orders and customer accounts'],
  ['Inventory', 'Stock, transfers and valuation by location'],
]

const modulesBelow = [
  ['Procurement', 'Requests, supplier orders and receiving'],
  ['People and approvals', 'Roles, responsibilities and sign-off'],
  ['Reporting', 'Dashboards built on the same records'],
]

const sharedRecords = ['Customers', 'Products', 'Suppliers', 'Transactions', 'Locations']

const migrationSteps = [
  ['Map the operation', 'We document how orders, stock, money and approvals move today, and where information is re-entered or lost.', 'A shared picture of the current operation'],
  ['Design the target system', 'We agree the modules, the data model and the integrations, and decide what to configure and what to build.', 'A signed-off system design'],
  ['Rehearse the migration', 'Existing data is cleaned and moved in repeated trial runs until totals and balances reconcile.', 'Data you can trust on day one'],
  ['Cut over', 'A planned switch, timed around your reporting calendar, with the old tools kept read-only for reference.', 'Teams working in the new system'],
  ['Stabilise and improve', 'We stay close through the first reporting cycles, fix what users find and tune the reports leaders rely on.', 'A system the business relies on'],
]

const stages = [
  ['Stage 1: Foundation', 'Finance and the shared records first, so every later module builds on reconciled data.', 'Typically the first release'],
  ['Stage 2: Operations', 'Inventory, sales and procurement join, and the handoffs between teams move into the system.', 'Added once Stage 1 is stable'],
  ['Stage 3: Insight', 'Dashboards, automated reports and integrations with banks, payment providers and partners.', 'Grows with the business'],
]

const faqs = [
  ['Do we have to replace all our current tools?', 'No. We often keep tools that work well and connect them to the new system, replacing only what is causing the fragmentation.'],
  ['How is existing data handled?', 'We audit, clean and migrate it in rehearsed runs, so the cut-over is predictable and the opening balances reconcile.'],
  ['Can it be rolled out in stages?', 'Yes. Most rollouts start with finance or inventory, then extend once that area is stable.'],
  ['Is this built on HAWILI Business?', 'Where it fits, yes. HAWILI Business gives a strong starting point that we configure and extend for your operation.'],
]

function ModuleCard({ title, text }) {
  return (
    <div className="pg-map__module">
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  )
}

export default function BusinessSystems() {
  return (
    <>
      <PageHero
        section="Solutions"
        title="One system for how the business actually works."
        intro="HAWILI connects finance, inventory, procurement, sales and reporting into one operational system, so every team works from the same records."
      />

      <section className="pg-section">
        <SplitIntro label="How HAWILI provides it" title="We start with the operation, not the software.">
          <p>Disconnected tools create disconnected decisions. We map how work really moves through your business, then design one system around it: shared records, clear responsibilities and workflows your teams recognise.</p>
        </SplitIntro>
      </section>

      <section className="pg-section pg-section--tint">
        <div className="page-shell">
          <SectionHeading title="One set of records, every team" note="Each module reads and writes the same data. Nothing is re-typed between departments." />
          <div className="pg-map">
            <div className="pg-map__row pg-map__row--above">
              {modulesAbove.map(([title, text]) => <ModuleCard key={title} title={title} text={text} />)}
            </div>
            <div className="pg-map__core">
              <strong>Shared records</strong>
              <ul>{sharedRecords.map((record) => <li key={record}>{record}</li>)}</ul>
            </div>
            <div className="pg-map__row pg-map__row--below">
              {modulesBelow.map(([title, text]) => <ModuleCard key={title} title={title} text={text} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="pg-section pg-section--dark">
        <div className="page-shell">
          <SectionHeading title="Moving off your current tools" note="A migration you can plan around, not a weekend you have to survive." />
          <Timeline steps={migrationSteps} />
        </div>
      </section>

      <section className="pg-section">
        <div className="page-shell">
          <SectionHeading title="Rolled out in stages" note="Each stage is useful on its own and makes the next one easier." />
          <CardGrid items={stages} />
        </div>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedLinks links={othersIn(solutionLinks, '/solutions/business-systems')} />
      <CtaSection title="Map your operation with us." label="Book a mapping session" />
    </>
  )
}
