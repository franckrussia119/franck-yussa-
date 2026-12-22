import Link from 'next/link'
import Hero from './_components/hero'
import NdopPattern from '@/components/NdopPattern'
import Photo from '@/components/Photo'
import { getContent } from '@/lib/content'

export default function Home() {
  const c = getContent()
  const h = c.home
  const [g1, g2, g3, ...gMore] = h.gallery.filter((g) => g.src)

  return (
    <>
      <Hero {...h.hero} cta={c.site.ctaLabel} />

      {h.credentials.length > 0 && (
        <section className="section--tight bg-mist" aria-label="Credentials">
          <div className="container grid-4">
            {h.credentials.map((x, i) => (
              <div key={i} style={{ borderTop: '2px solid var(--brass)', paddingTop: '1rem' }}>
                <p className="t-h3" style={{ fontFamily: 'var(--serif-display)', fontSize: 'clamp(1.5rem, 2.4vw, 1.9rem)' }}>{x.value}</p>
                <p className="t-small" style={{ marginTop: '0.4rem' }}>{x.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* About */}
      <section className="section">
        <div className="container about-grid">
          <div>
            <p className="t-label">{h.about.label}</p>
            <h2 className="t-h1" style={{ marginTop: '1rem', maxWidth: '16ch' }}>{h.about.title}</h2>
            {h.about.lead && <p className="t-lead" style={{ marginTop: '1.5rem', maxWidth: '44ch' }}>{h.about.lead}</p>}
            {h.about.body && <p className="t-body" style={{ marginTop: '1.25rem', maxWidth: '52ch' }}>{h.about.body}</p>}
            <div className="btn-row" style={{ marginTop: '2.25rem' }}>
              <Link href="/contact" className="btn btn--brass">{c.site.ctaLabel}</Link>
              <Link href="/experience" className="btn btn--outline">Read his experience</Link>
            </div>
          </div>
          <div className="about-visual">
            <div className="about-ndop" aria-hidden>
              <NdopPattern width={150} height={900} seed={11} />
            </div>
            <Photo img={h.about.image} className="photo about-photo" />
          </div>
        </div>
      </section>

      {/* Practice areas */}
      {h.practice.length > 0 && (
        <section id="practice" className="section bg-mist" style={{ scrollMarginTop: 'var(--nav-h)' }}>
          <div className="container">
            <div className="split" style={{ alignItems: 'end', marginBottom: '2.5rem' }}>
              <h2 className="t-h2">{h.practiceTitle}</h2>
              <p className="t-body">{h.practiceIntro}</p>
            </div>
            <div className="rows">
              {h.practice.map((p, i) => (
                <div key={i} className="row-item">
                  <h3 className="t-h3">{p.title}</h3>
                  <p className="t-body">{p.desc}</p>
                </div>
              ))}
            </div>
            <p style={{ marginTop: '2rem' }}><Link href="/skills" className="text-link">See full expertise</Link></p>
          </div>
        </section>
      )}

      {/* On the record */}
      {h.record.length > 0 && (
        <section className="section bg-indigo">
          <div className="container">
            <h2 className="t-h2" style={{ color: '#fff', maxWidth: '20ch' }}>{h.recordTitle}</h2>
            <div className="grid-3" style={{ marginTop: '2.75rem' }}>
              {h.record.map((r, i) => (
                <figure key={i}>
                  <Photo img={r.image} style={{ aspectRatio: '4 / 5' }} />
                  <figcaption className="photo-caption">
                    <p className="t-h4" style={{ color: '#fff' }}>{r.title}</p>
                    <p className="t-small" style={{ marginTop: '0.3rem' }}>{r.desc}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Experience */}
      {c.experience.items.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="split" style={{ alignItems: 'end', marginBottom: '2.5rem' }}>
              <h2 className="t-h2">{h.experienceTitle}</h2>
              <p className="t-body">{h.experienceIntro}</p>
            </div>
            <div className="timeline">
              {c.experience.items.slice(0, 4).map((e, i) => (
                <div key={i} className="timeline-item">
                  <p className="t-label">{e.when}</p>
                  <div>
                    <h3 className="t-h3">{e.role}</h3>
                    <p style={{ color: 'var(--slate)', marginTop: '0.2rem' }}>{e.org}</p>
                    {e.points.length > 0 && (
                      <ul className="bullets" style={{ marginTop: '0.75rem' }}>
                        {e.points.map((p, j) => <li key={j}>{p}</li>)}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
            {c.experience.items.length > 4 && <p style={{ marginTop: '2rem' }}><Link href="/experience" className="text-link">Full experience</Link></p>}
          </div>
        </section>
      )}

      {/* Academic */}
      {h.education.length > 0 && (
        <section className="section bg-mist">
          <div className="container split split--7-5 split--top">
            <div>
              <h2 className="t-h2">{h.educationTitle}</h2>
              <div className="rows" style={{ marginTop: '2rem' }}>
                {h.education.map((e, i) => (
                  <div key={i}>
                    <p className="t-label">{e.label}</p>
                    <h3 className="t-h3" style={{ marginTop: '0.35rem' }}>{e.title}</h3>
                    {(e.detail || e.link) && (
                      <p className="t-small" style={{ marginTop: '0.4rem' }}>
                        {e.detail}{' '}
                        {e.link && <a href={e.link} target="_blank" rel="noopener noreferrer" className="text-link">{e.linkLabel || 'Read more'}</a>}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <p style={{ marginTop: '2rem' }}><Link href="/research" className="text-link">Research and publications</Link></p>
            </div>
            <Photo img={h.educationImage} className="photo order-first-mobile" style={{ aspectRatio: '4 / 5.5' }} />
          </div>
        </section>
      )}

      {/* Languages & regions */}
      <section className="section">
        <div className="container grid-2">
          <div>
            <h2 className="t-h2">{h.languagesTitle}</h2>
            <p className="t-body" style={{ marginTop: '1rem' }}>{h.languagesIntro}</p>
            <div className="chips" style={{ marginTop: '1.5rem' }}>
              {c.languages.filter((l) => l.name).map((l, i) => (
                <span key={i} className="chip">{l.name}{l.level && <small>{l.level}</small>}</span>
              ))}
            </div>
          </div>
          <div>
            <h2 className="t-h2">{h.regionsTitle}</h2>
            <p className="t-body" style={{ marginTop: '1rem' }}>{h.regionsIntro}</p>
            <div className="chips" style={{ marginTop: '1.5rem' }}>
              {c.regions.filter(Boolean).map((r, i) => <span key={i} className="chip">{r}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* Why clients choose */}
      {h.why.length > 0 && (
        <section className="section bg-mist">
          <div className="container">
            <h2 className="t-h2" style={{ maxWidth: '22ch' }}>{h.whyTitle}</h2>
            <div className="grid-3" style={{ marginTop: '2.5rem' }}>
              {h.why.map((w, i) => (
                <div key={i} style={{ borderTop: '2px solid var(--brass)', paddingTop: '1.25rem' }}>
                  <h3 className="t-h3">{w.title}</h3>
                  <p className="t-body" style={{ marginTop: '0.6rem' }}>{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials (shown once added in the admin page) */}
      {h.testimonials.filter((t) => t.quote).length > 0 && (
        <section className="section">
          <div className="container grid-2">
            {h.testimonials.filter((t) => t.quote).map((t, i) => (
              <figure key={i}>
                <blockquote className="t-quote">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption style={{ marginTop: '1rem' }}><span className="t-h4">{t.name}</span><br /><span className="t-small">{t.role}</span></figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Gallery */}
      {g1 && (
        <section className="section">
          <div className="container">
            <h2 className="t-h2">{h.galleryTitle}</h2>
            <div className="gallery" style={{ marginTop: '2.5rem', ...(g2 ? {} : { gridTemplateColumns: '1fr' }) }}>
              <Photo img={g1} className="photo g-a" />
              <Photo img={g2} className="photo g-b" style={g3 ? undefined : { gridRow: '1 / 3' }} />
              <Photo img={g3} className="photo g-c" />
            </div>
            {gMore.length > 0 && (
              <div className="grid-3" style={{ marginTop: 'clamp(0.75rem, 2vw, 1.25rem)', gap: 'clamp(0.75rem, 2vw, 1.25rem)' }}>
                {gMore.map((g, i) => <Photo key={i} img={g} style={{ aspectRatio: '4 / 3' }} />)}
              </div>
            )}
          </div>
        </section>
      )}
    </>
  )
}
