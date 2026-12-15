import { useState } from 'react'
import { CardGrid, CtaSection, FaqSection, PageHero, RelatedLinks, SectionHeading, SplitIntro, Timeline } from '../../components/PageParts.jsx'
import { demoLink, linkFor } from '../../content/links.js'

const modules = [
  {
    name: 'Finance',
    summary: 'Invoicing, payments, expenses and the general ledger, kept in step with what happens in the operation.',
    features: ['Sales and purchase invoices', 'Payments and bank reconciliation', 'Expense claims', 'General ledger and period close'],
  },
  {
    name: 'Inventory',
    summary: 'Stock levels, transfers and valuations across warehouses, shops and branches.',
    features: ['Stock by location', 'Transfers between sites', 'Stock counts and adjustments', 'Valuation and reorder levels'],
  },
  {
    name: 'Sales and customers',
    summary: 'Quotes, orders and customer accounts, with a history every team can see.',
    features: ['Quotes and orders', 'Customer accounts and statements', 'Price lists', 'Delivery tracking'],
  },
  {
    name: 'Purchasing',
    summary: 'Purchase requests, supplier orders and receiving, with approvals that match your policies.',
    features: ['Purchase requests', 'Supplier orders', 'Goods received', 'Supplier records'],
  },
  {
    name: 'Teams and approvals',
    summary: 'Roles, permissions and approval flows that reflect who is responsible for what.',
    features: ['Roles and permissions', 'Approval rules by amount or type', 'Activity history', 'Branch-level access'],
  },
  {
    name: 'Reporting',
    summary: 'Dashboards and exports built on live records, from daily sales to month-end close.',
    features: ['Live dashboards', 'Financial statements', 'Stock and sales reports', 'Exports to spreadsheets'],
  },
]

const audiences = [
  ['Growing businesses', 'Teams that have outgrown spreadsheets and disconnected apps and need one dependable system.'],
  ['Multi-branch operations', 'Organisations running several sites that need consistent processes and a single view of stock and sales.'],
  ['Finance-led teams', 'Leaders who need reliable numbers, clear controls and a faster close.'],
]

const gettingStarted = [
  ['Demo and fit check', 'We walk through HAWILI Business against your real workflows and agree where it fits and where it needs extending.'],
  ['Configuration', 'Modules, roles, approval flows and reports are set up for your organisation.'],
  ['Data and training', 'Opening balances, products and customers are imported, and each team is trained on its own workflows.'],
  ['Go live and support', 'You go live with us alongside, then move to ongoing support and regular updates.'],
]

const faqs = [
  ['Can HAWILI Business be customised?', 'Yes. Most needs are met through configuration, and anything specific to your operation can be built as an extension by our engineering team.'],
  ['Can we start with only some modules?', 'Yes. Many organisations begin with finance or inventory and add modules once the first area is running smoothly.'],
  ['Does it connect to our other tools?', 'HAWILI Business connects to banks, payment providers and other systems through documented interfaces.'],
]

function ModuleTour() {
  const [active, setActive] = useState(0)
  const module = modules[active]
  return (
    <div className="pg-tour">
      <div className="pg-tour__tabs" role="tablist" aria-label="HAWILI Business modules">
        {modules.map((item, index) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            id={`module-tab-${index}`}
            aria-selected={index === active}
            aria-controls="module-panel"
            className={index === active ? 'is-active' : ''}
            onClick={() => setActive(index)}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>{item.name}
          </button>
        ))}
      </div>
      <div className="pg-tour__panel" role="tabpanel" id="module-panel" aria-labelledby={`module-tab-${active}`}>
        <h3>{module.name}</h3>
        <p>{module.summary}</p>
        <ul>{module.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
      </div>
    </div>
  )
}

export default function HawiliBusiness() {
  return (
    <>
      <PageHero
        section="Products"
        title="HAWILI Business, built around how you operate."
        intro="A practical business platform that brings finance, operations, sales and teams into one clear workspace."
      />

      <section className="pg-section">
        <SplitIntro label="The product" title="One workspace for the whole operation.">
          <p>HAWILI Business connects core processes, reduces manual handoffs and gives leaders visibility across the operation, while staying flexible enough to adapt as the business grows.</p>
        </SplitIntro>
      </section>

      <section className="pg-section pg-section--tint">
        <div className="page-shell">
          <SectionHeading title="Explore the modules" note="Every module shares the same records, so nothing is entered twice." />
          <ModuleTour />
        </div>
      </section>

      <section className="pg-section">
        <div className="page-shell">
          <SectionHeading title="Who it is for" />
          <CardGrid items={audiences} />
        </div>
      </section>

      <section className="pg-section pg-section--dark">
        <div className="page-shell">
          <SectionHeading title="Getting started" note="From first demo to a live system, with us alongside." />
          <Timeline steps={gettingStarted} />
        </div>
      </section>

      <FaqSection faqs={faqs} />
      <RelatedLinks title="Related" links={[linkFor('/products/hawili-saas'), linkFor('/solutions/business-systems')]} />
      <CtaSection
        title="See HAWILI Business in action."
        text="We will walk you through the platform using your own workflows, and tell you honestly where it fits."
        label="Request a demo"
        href={demoLink('HAWILI Business')}
      />
    </>
  )
}
