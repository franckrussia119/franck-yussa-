import type { Metadata } from 'next'
import { Mail, Phone, MapPin } from 'lucide-react'
import PageHeader from '@/components/PageHeader'
import ContactForm from './contact-form'
import { getContent } from '@/lib/content'

export function generateMetadata(): Metadata {
  const { contact: c } = getContent()
  return { title: c.title, description: c.subtitle }
}

const linkStyle: React.CSSProperties = { display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.35rem', fontWeight: 600, wordBreak: 'break-all' }

export default function Contact() {
  const { contact: c, site, regions, languages } = getContent()
  return (
    <>
      <PageHeader title={c.title} subtitle={c.subtitle} image={c.image} />

      <section className="section">
        <div className="container split split--7-5 split--top">
          <div>
            <h2 className="t-h2" style={{ marginBottom: '2rem' }}>{c.formTitle}</h2>
            <ContactForm email={site.email} />
          </div>

          <aside className="rows" aria-label="Contact details">
            {site.email && (
              <div>
                <p className="t-label">Email</p>
                <a href={`mailto:${site.email}`} style={linkStyle}><Mail size={17} style={{ flexShrink: 0 }} /> {site.email}</a>
              </div>
            )}
            {site.phone && (
              <div>
                <p className="t-label">Phone</p>
                <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} style={linkStyle}><Phone size={17} style={{ flexShrink: 0 }} /> {site.phone}</a>
              </div>
            )}
            {c.address && (
              <div>
                <p className="t-label">Office</p>
                <p className="t-body" style={{ marginTop: '0.35rem', whiteSpace: 'pre-line', display: 'flex', gap: '0.5rem' }}><MapPin size={17} style={{ flexShrink: 0, marginTop: 4 }} /> <span>{c.address}</span></p>
              </div>
            )}
            {c.practiceText && (
              <div>
                <p className="t-label">Practice areas</p>
                <p className="t-body" style={{ marginTop: '0.35rem' }}>{c.practiceText}</p>
              </div>
            )}
            <div>
              <p className="t-label">Regions</p>
              <p className="t-body" style={{ marginTop: '0.35rem' }}>{regions.filter(Boolean).join(', ')}.</p>
            </div>
            <div>
              <p className="t-label">Languages</p>
              <p className="t-body" style={{ marginTop: '0.35rem' }}>{languages.map((l) => l.name).filter(Boolean).join(', ')}.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
