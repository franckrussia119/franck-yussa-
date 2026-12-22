import type { Img } from '@/lib/defaults'

// A framed photo from the editable content. Renders nothing without a source.
export default function Photo({ img, className = 'photo', style, eager, alt }: { img?: Img; className?: string; style?: React.CSSProperties; eager?: boolean; alt?: string }) {
  if (!img?.src) return null
  return (
    <div className={className} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={img.src} alt={alt ?? img.alt ?? ''} loading={eager ? undefined : 'lazy'} style={{ objectPosition: img.pos || 'center' }} />
    </div>
  )
}
