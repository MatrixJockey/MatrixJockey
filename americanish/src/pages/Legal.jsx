import { Link, useParams } from 'react-router-dom'
import PageTitle from '../components/PageTitle.jsx'
import { brand } from '../content.js'

// Pages a German online shop must have. The text below is a checklist of
// what each page needs, NOT finished legal text: have a lawyer or a legal
// text service (e.g. IT-Recht Kanzlei, Händlerbund, Trusted Shops) supply
// the final wording before taking real orders.

export const legalPages = [
  {
    id: 'imprint',
    title: 'Imprint',
    de: 'Impressum',
    needs: [
      'Full legal name of the business owner or company, and its legal form',
      'Postal address (no P.O. box)',
      `Email (${brand.email}) and a second fast contact route, e.g. a phone number`,
      'Commercial register and number, if registered',
      'VAT ID (USt-IdNr.), if you have one',
      'Person responsible for content (§ 18 MStV)',
      'Statement on consumer dispute resolution (§ 36 VSBG)',
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy policy',
    de: 'Datenschutzerklärung',
    needs: [
      'Who is responsible for data processing, and how to contact them',
      'Hosting: DigitalOcean (server logs, location of the servers)',
      'Payments: Stripe (what is shared, legal basis, transfers outside the EU)',
      'Fonts: Google Fonts are loaded from Google’s servers (or self-host them to avoid this)',
      'Cart stored in the visitor’s own browser (localStorage)',
      'Order data you keep, why, and for how long',
      'Visitors’ rights under the GDPR and the right to complain to a supervisory authority',
    ],
  },
  {
    id: 'terms',
    title: 'Terms',
    de: 'AGB',
    needs: [
      'Who the contract is with, and how and when it is formed',
      'Prices (incl. VAT), shipping costs and payment methods',
      'Delivery areas and delivery times',
      'Retention of title, warranty (statutory rights), liability',
      'Customs duties and import taxes for orders outside the EU',
      'Where the contract text is stored and which languages are offered',
    ],
  },
  {
    id: 'returns',
    title: 'Returns',
    de: 'Widerrufsbelehrung',
    needs: [
      'The statutory 14-day right of withdrawal, in the legally required wording',
      'Who pays return shipping',
      'Exceptions, e.g. personalised items or opened sealed recordings',
      'The model withdrawal form (Muster-Widerrufsformular)',
    ],
  },
  {
    id: 'shipping',
    title: 'Shipping & payment',
    de: 'Versand & Zahlung',
    needs: [
      'Shipping costs per zone (Germany, EU, rest of world), matching the shop settings',
      'Delivery times per zone',
      'Payment methods offered in Stripe Checkout',
      'Note on customs duties for non-EU countries',
    ],
  },
]

export default function Legal() {
  const { page } = useParams()
  const doc = legalPages.find((p) => p.id === page) ?? legalPages[0]

  return (
    <>
      <PageTitle kicker={doc.de} sub="Draft: this page still needs its final legal text.">
        {doc.title}
      </PageTitle>
      <section className="section legal">
        <p className="notice">
          Placeholder. Before the shop takes real orders, replace this with text from a lawyer or a legal text service. This list shows what
          the page must cover.
        </p>
        <ul className="legal__list">
          {doc.needs.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <nav className="legal__nav" aria-label="Legal pages">
          {legalPages.map((p) => (
            <Link key={p.id} to={`/legal/${p.id}`} aria-current={p.id === doc.id ? 'page' : undefined}>
              {p.title}
            </Link>
          ))}
        </nav>
      </section>
    </>
  )
}
