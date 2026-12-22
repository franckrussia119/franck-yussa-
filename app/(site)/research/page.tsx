import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import Photo from '@/components/Photo'
import { getContent } from '@/lib/content'

export function generateMetadata(): Metadata {
  const { research: r } = getContent()
  return { title: r.title, description: r.subtitle }
}

export default function Research() {
  const { research: r } = getContent()
  const photos = r.gallery.filter((g) => g.src)
  const cls = ['d-a', 'd-b', 'd-c']
  return (
    <>
      <PageHeader title={r.title} subtitle={r.subtitle} image={r.image} />

      <section className="section">
        <div className="container container--narrow" style={{ maxWidth: 1000 }}>
          {r.intro && <p className="t-lead">{r.intro}</p>}
          <div className="rows" style={{ marginTop: '3rem' }}>
            {r.items.map((it, i) => (
              <article key={i} style={{ paddingBlock: '2rem' }}>
                <p className="t-label">{it.label}</p>
                <h2 className="t-h3" style={{ marginTop: '0.4rem', fontSize: 'clamp(1.3rem, 2.2vw, 1.65rem)' }}>{it.title}</h2>
                {it.subtitle && <p className="t-body" style={{ marginTop: '0.6rem', fontStyle: 'italic', fontFamily: 'var(--serif)' }}>{it.subtitle}</p>}
                {it.meta && <p className="t-small" style={{ marginTop: '0.6rem' }}>{it.meta}</p>}
                {it.link && (
                  <p style={{ marginTop: '0.9rem' }}>
                    <a href={it.link} target="_blank" rel="noopener noreferrer" className="text-link">{it.linkLabel || 'Read more'}</a>
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {photos.length > 0 && (
        <section className="section bg-mist">
          <div className="container">
            <h2 className="t-h2">{r.galleryTitle}</h2>
            {r.galleryText && <p className="t-body" style={{ marginTop: '0.75rem' }}>{r.galleryText}</p>}
            {photos.length >= 3 ? (
              <>
                <div className="defence-grid" style={{ marginTop: '2.5rem' }}>
                  {photos.slice(0, 3).map((d, i) => <Photo key={i} img={d} className={`photo ${cls[i]}`} />)}
                </div>
                {photos.length > 3 && (
                  <div className="grid-3" style={{ marginTop: 'clamp(0.75rem, 2vw, 1.25rem)', gap: 'clamp(0.75rem, 2vw, 1.25rem)' }}>
                    {photos.slice(3).map((d, i) => <Photo key={i} img={d} style={{ aspectRatio: '4 / 3' }} />)}
                  </div>
                )}
              </>
            ) : (
              <div className="grid-2" style={{ marginTop: '2.5rem' }}>
                {photos.map((d, i) => <Photo key={i} img={d} style={{ aspectRatio: '4 / 3' }} />)}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  )
}
