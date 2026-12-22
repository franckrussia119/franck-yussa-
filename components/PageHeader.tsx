import type { Img } from '@/lib/defaults'

// Inner-page header: indigo band with the page title on the left and, when an
// image is given, a framed photo on the right (stacks above on phones).
export default function PageHeader({ title, subtitle, image }: { title: string; subtitle?: string; image?: Img }) {
  return (
    <section className="bg-indigo" style={{ paddingTop: 'var(--nav-h)' }}>
      <div className="container split" style={{ paddingBlock: 'clamp(2.5rem, 7vw, 5rem)', alignItems: 'end' }}>
        <div>
          <h1 className="t-h1" style={{ color: '#fff' }}>{title}</h1>
          {subtitle && <p className="t-lead" style={{ marginTop: '1.25rem' }}>{subtitle}</p>}
        </div>
        {image?.src && (
          <div className="photo" style={{ aspectRatio: '16 / 10', maxHeight: 360 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.src} alt={image.alt || ''} style={{ objectPosition: image.pos || 'center 30%' }} />
          </div>
        )}
      </div>
    </section>
  )
}
