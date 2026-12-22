import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import { getContent } from '@/lib/content'

export function generateMetadata(): Metadata {
  const { experience: e } = getContent()
  return { title: e.title, description: e.subtitle }
}

export default function Experience() {
  const { experience: e, site } = getContent()
  return (
    <>
      <PageHeader title={e.title} subtitle={e.subtitle} image={e.image} />
      <section className="section">
        <div className="container container--narrow" style={{ maxWidth: 1000 }}>
          <div className="timeline">
            {e.items.map((x, i) => (
              <div key={i} className="timeline-item">
                <p className="t-label">{x.when}</p>
                <div>
                  <h2 className="t-h3">{x.role}</h2>
                  <p style={{ color: 'var(--slate)', marginTop: '0.2rem' }}>{x.org}</p>
                  {x.points.length > 0 && (
                    <ul className="bullets" style={{ marginTop: '0.75rem' }}>
                      {x.points.map((p, j) => <li key={j}>{p}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="btn-row" style={{ marginTop: '3rem' }}>
            <Link href="/contact" className="btn btn--ink">{site.ctaLabel}</Link>
            <Link href="/research" className="text-link" style={{ alignSelf: 'center' }}>Education and research</Link>
          </div>
        </div>
      </section>
    </>
  )
}
