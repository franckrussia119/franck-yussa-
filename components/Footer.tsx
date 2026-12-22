import Link from 'next/link'
import { Mail, Phone } from 'lucide-react'
import Wordmark from './Wordmark'
import SocialLinks from './SocialLinks'
import { getContent } from '@/lib/content'

const LINKS: [string, string][] = [['/', 'Home'], ['/skills', 'Expertise'], ['/experience', 'Experience'], ['/clients', 'Clients'], ['/research', 'Research'], ['/books', 'Books'], ['/contact', 'Contact']]

export default function Footer() {
  const { site, footer } = getContent()
  return (
    <footer className="bg-ink" style={{ color: 'rgba(255,255,255,0.68)' }}>
      <div className="container" style={{ paddingBlock: 'clamp(3.5rem, 7vw, 5.5rem) 2rem' }}>
        <div className="split split--7-5" style={{ alignItems: 'end', paddingBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div>
            <h2 className="t-h2" style={{ color: '#fff', maxWidth: '18ch' }}>{footer.title}</h2>
            {footer.text && <p className="t-body" style={{ marginTop: '1rem', color: 'rgba(255,255,255,0.72)' }}>{footer.text}</p>}
          </div>
          <div className="btn-row">
            <Link href="/contact" className="btn btn--brass">{site.ctaLabel}</Link>
            {site.email && <a href={`mailto:${site.email}`} className="btn btn--ghost">Email directly</a>}
          </div>
        </div>

        <div className="grid-3" style={{ paddingTop: '3rem' }}>
          <div className="stack">
            <Wordmark name={site.name} tagline={site.tagline} />
            {footer.about && <p className="t-small" style={{ maxWidth: '34ch' }}>{footer.about}</p>}
            <SocialLinks social={site.social} />
          </div>
          <nav aria-label="Footer" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem 1.5rem', alignContent: 'start' }}>
            {LINKS.map(([h, l]) => (
              <Link key={h} href={h} style={{ color: 'rgba(255,255,255,0.72)', padding: '0.2rem 0' }}>{l}</Link>
            ))}
          </nav>
          <div className="stack">
            {site.email && (
              <a href={`mailto:${site.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#fff', wordBreak: 'break-all' }}>
                <Mail size={16} style={{ flexShrink: 0 }} /> {site.email}
              </a>
            )}
            {site.phone && (
              <a href={`tel:${site.phone.replace(/[^\d+]/g, '')}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#fff' }}>
                <Phone size={16} style={{ flexShrink: 0 }} /> {site.phone}
              </a>
            )}
            {footer.quote && <p className="t-small" style={{ fontStyle: 'italic', fontFamily: 'var(--serif)', maxWidth: '40ch' }}>{footer.quote}</p>}
          </div>
        </div>

        <p className="t-small" style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          © {new Date().getFullYear()} {site.nameWithDegree}
        </p>
      </div>
    </footer>
  )
}
