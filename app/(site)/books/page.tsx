import type { Metadata } from 'next'
import Link from 'next/link'
import PageHeader from '@/components/PageHeader'
import Photo from '@/components/Photo'
import { getContent } from '@/lib/content'

export function generateMetadata(): Metadata {
  const { books: b } = getContent()
  return { title: b.title, description: b.upcomingLead || b.subtitle }
}

export default function Books() {
  const { books: b } = getContent()
  const items = b.items.filter((x) => x.title)
  return (
    <>
      <PageHeader title={b.title} subtitle={b.subtitle} image={b.image} />
      {items.length > 0 && (
        <section className="section">
          <div className="container" style={{ display: 'grid', gap: '3.5rem' }}>
            {items.map((x, i) => (
              <article key={i} className="book-item">
                {x.cover.src ? <Photo img={{ ...x.cover, alt: x.cover.alt || `Cover of ${x.title}` }} className="photo book-cover" /> : <div className="book-cover book-cover--blank" aria-hidden><span>{x.title}</span></div>}
                <div>
                  {(x.year || x.publisher) && <p className="t-label">{[x.publisher, x.year].filter(Boolean).join(' · ')}</p>}
                  <h2 className="t-h2" style={{ marginTop: '0.5rem' }}>{x.title}</h2>
                  {x.desc && <p className="t-body" style={{ marginTop: '1rem', whiteSpace: 'pre-line' }}>{x.desc}</p>}
                  {x.link && <p style={{ marginTop: '1.5rem' }}><a href={x.link} target="_blank" rel="noopener noreferrer" className="btn btn--ink">Get the book</a></p>}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
      {b.upcomingTitle && (
        <section className={`section ${items.length ? 'bg-mist' : ''}`}>
          <div className="container container--narrow stack-lg">
            <h2 className="t-h2">{b.upcomingTitle}</h2>
            {b.upcomingLead && <p className="t-lead">{b.upcomingLead}</p>}
            {b.upcomingText && <p className="t-body">{b.upcomingText}</p>}
            <div className="btn-row">
              <Link href="/contact" className="btn btn--ink">Get in touch</Link>
              <Link href="/research" className="text-link" style={{ alignSelf: 'center' }}>Current research</Link>
            </div>
          </div>
        </section>
      )}
    </>
  )
}
