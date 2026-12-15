import { CtaSection, PageHero, RelatedLinks } from '../components/PageParts.jsx'

const popular = [
  { href: '/solutions', title: 'Solutions', text: 'Software development, business systems and SaaS.' },
  { href: '/products', title: 'Products', text: 'HAWILI Business and HAWILI SaaS.' },
  { href: '/what-we-do', title: 'What we do', text: 'Our capabilities and how we work.' },
]

export default function NotFound() {
  return (
    <>
      <PageHero
        section="Not found"
        title="This page does not exist."
        intro="The link may be out of date, or the page may have moved. Try one of the pages below, or return to the home page."
      />
      <RelatedLinks title="Popular pages" links={popular} />
      <CtaSection title="Looking for something specific?" text="Tell us what you need and we will point you in the right direction." label="Get in touch" />
    </>
  )
}
