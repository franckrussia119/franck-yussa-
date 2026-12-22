import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { getContent } from '@/lib/content'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const { site } = getContent()
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Navbar name={site.name} tagline={site.tagline} cta={site.ctaLabel} social={site.social} />
      <main id="main">{children}</main>
      <Footer />
    </>
  )
}
