import type { Metadata, Viewport } from 'next'
import '@fontsource/libre-caslon-display/400.css'
import '@fontsource/libre-caslon-text/400.css'
import '@fontsource/libre-caslon-text/400-italic.css'
import '@fontsource/hanken-grotesk/400.css'
import '@fontsource/hanken-grotesk/500.css'
import '@fontsource/hanken-grotesk/600.css'
import './globals.css'
import { getContent } from '@/lib/content'

export async function generateMetadata(): Promise<Metadata> {
  const { site, home } = getContent()
  const title = `${site.nameWithDegree.replace(/^(.*), PhD$/, 'Dr. $1, PhD')} | ${home.hero.label}`
  let base: URL
  try { base = new URL(site.url) } catch { base = new URL('https://frankyussa.com') }
  return {
    metadataBase: base,
    title: { default: title, template: `%s | ${site.name}` },
    description: site.seoDescription,
    openGraph: {
      type: 'website',
      siteName: site.name,
      title,
      description: site.seoDescription,
      images: home.hero.image.src ? [{ url: home.hero.image.src, alt: home.hero.image.alt || site.name }] : [],
    },
    twitter: { card: 'summary_large_image' },
  }
}

export const viewport: Viewport = { themeColor: '#0f1830', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
