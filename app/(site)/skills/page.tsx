import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import Photo from '@/components/Photo'
import { getContent } from '@/lib/content'

export function generateMetadata(): Metadata {
  const { skills: s } = getContent()
  return { title: s.title, description: s.subtitle }
}

export default function Skills() {
  const { skills: s } = getContent()
  return (
    <>
      <PageHeader title={s.title} subtitle={s.subtitle} image={s.image} />

      {s.core.length > 0 && (
        <section className="section">
          <div className="container">
            <h2 className="t-h2" style={{ marginBottom: '2.5rem' }}>{s.coreTitle}</h2>
            <div className="rows">
              {s.core.map((c, i) => (
                <div key={i} className="row-item">
                  <h3 className="t-h3">{c.title}</h3>
                  <p className="t-body">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {s.solutions.map((x, i) => (
        <section key={i} className={`section ${i % 2 === 0 ? 'bg-mist' : ''}`}>
          <div className="container split">
            <Photo img={x.image} className={`photo ${i % 2 ? '' : 'order-first-mobile'}`} style={{ aspectRatio: '4 / 5', order: i % 2 ? 2 : 0 }} />
            <div>
              <h2 className="t-h2">{x.title}</h2>
              {x.desc && <p className="t-body" style={{ marginTop: '1rem' }}>{x.desc}</p>}
              {x.points.length > 0 && (
                <div className="rows" style={{ marginTop: '2rem' }}>
                  {x.points.map((p, j) => (
                    <div key={j} style={{ paddingBlock: '1.1rem' }}>
                      <p className="t-h4">{p.title}</p>
                      <p className="t-small" style={{ marginTop: '0.2rem' }}>{p.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      ))}

      <section className="section bg-indigo">
        <div className="container">
          <h2 className="t-h2" style={{ color: '#fff' }}>{s.regionsTitle}</h2>
          <div className="grid-4" style={{ marginTop: '2.5rem' }}>
            {s.regions.map((r, i) => (
              <div key={i} style={{ borderTop: '2px solid var(--brass)', paddingTop: '1.25rem' }}>
                <h3 className="t-h3" style={{ color: '#fff' }}>{r.region}</h3>
                <ul className="bullets" style={{ marginTop: '0.75rem', color: 'rgba(255,255,255,0.75)' }}>
                  {r.items.map((it, j) => <li key={j}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p style={{ marginTop: '3rem' }}><Link href="/contact" className="btn btn--brass">Discuss your transaction</Link></p>
        </div>
      </section>
    </>
  )
}
