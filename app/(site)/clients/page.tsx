import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import { getContent } from '@/lib/content'

export function generateMetadata(): Metadata {
  const { clients: c } = getContent()
  return { title: c.title, description: c.subtitle }
}

export default function Clients() {
  const { clients: c, regions, site } = getContent()
  return (
    <>
      <PageHeader title={c.title} subtitle={c.subtitle} image={c.image} />

      {c.types.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="t-h2" style={{ maxWidth: '20ch' }}>{c.typesTitle}</h2>
            <div className="grid-3" style={{ marginTop: '2.5rem', rowGap: '2.5rem' }}>
              {c.types.map((x, i) => (
                <div key={i} style={{ borderTop: '2px solid var(--brass)', paddingTop: '1.25rem' }}>
                  <h3 className="t-h3">{x.title}</h3>
                  <p className="t-body" style={{ marginTop: '0.5rem' }}>{x.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {c.quote && (
        <section className="section bg-indigo">
          <div className="container container--narrow">
            <figure>
              <blockquote className="t-quote" style={{ color: '#fff' }}>&ldquo;{c.quote}&rdquo;</blockquote>
              {c.quoteAuthor && <figcaption style={{ marginTop: '1.5rem', color: 'var(--brass)', fontWeight: 600 }}>{c.quoteAuthor}</figcaption>}
            </figure>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container split">
          <div>
            <h2 className="t-h2">{c.regionsTitle}</h2>
            <div className="chips" style={{ marginTop: '1.5rem' }}>
              {regions.filter(Boolean).map((r, i) => <span key={i} className="chip">{r}</span>)}
            </div>
          </div>
          <div className="stack-lg">
            {c.regionsText && <p className="t-body">{c.regionsText}</p>}
            <p><Link href="/contact" className="btn btn--ink">{site.ctaLabel}</Link></p>
          </div>
        </div>
      </section>
    </>
  )
}
