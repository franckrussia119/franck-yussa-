// Describes the forms of the admin page: which fields exist, their labels and
// help texts. The values themselves live in lib/defaults.ts / content.json.

export type Field =
  | { k: string; label: string; type: 'text' | 'textarea' | 'url' | 'email'; hint?: string }
  | { k: string; label: string; type: 'image'; hint?: string }
  | { k: string; label: string; type: 'strings'; hint?: string; itemLabel?: string }
  | { k: string; label: string; type: 'list'; hint?: string; itemLabel: string; titleKey?: string; fields: Field[] }

export type Section = { id: string; label: string; intro?: string; page?: string; fields: Field[] }

const img = (k: string, label: string, hint?: string): Field => ({ k, label, type: 'image', hint })
const t = (k: string, label: string, hint?: string): Field => ({ k, label, type: 'text', hint })
const ta = (k: string, label: string, hint?: string): Field => ({ k, label, type: 'textarea', hint })
const url = (k: string, label: string, hint?: string): Field => ({ k, label, type: 'url', hint })
const titleDesc: Field[] = [t('title', 'Title'), ta('desc', 'Description')]
const pageHead: Field[] = [t('title', 'Page title'), ta('subtitle', 'Text under the title'), img('image', 'Photo at the top of the page')]

export const ITEM_TEMPLATES: Record<string, unknown> = {
  'home.testimonials': { quote: '', name: '', role: '' },
  'books.items': { title: '', year: '', publisher: '', desc: '', cover: { src: '', pos: 'center', alt: '' }, link: '' },
}

export const SECTIONS: Section[] = [
  {
    id: 'site', label: 'Contact & general', page: '/',
    intro: 'Name, email, phone and social links. They appear in the menu, the footer and the contact page.',
    fields: [
      t('site.name', 'Name shown on the site'),
      t('site.nameWithDegree', 'Name with degree', 'Used in the copyright line, e.g. "Frank-Valere Yussa, PhD".'),
      t('site.tagline', 'Line under the name in the menu'),
      { k: 'site.email', label: 'Public email', type: 'email', hint: 'Shown on the site. Contact-form messages are also sent here (unless CONTACT_TO_EMAIL is set in Coolify).' },
      t('site.phone', 'Phone / WhatsApp (optional)', 'Leave empty to hide.'),
      t('site.ctaLabel', 'Main button text', 'The gold button, e.g. "Book a consultation".'),
      url('site.social.linkedin', 'LinkedIn link', 'Full address starting with https://. Leave empty to hide the icon.'),
      url('site.social.facebook', 'Facebook link'),
      url('site.social.instagram', 'Instagram link'),
      url('site.social.x', 'X (Twitter) link'),
      url('site.social.youtube', 'YouTube link'),
      ta('site.seoDescription', 'Description for Google', 'One or two sentences shown under the site name in search results.'),
      url('site.url', 'Website address', 'e.g. https://frankyussa.com'),
    ],
  },
  {
    id: 'home', label: 'Home page', page: '/',
    fields: [
      t('home.hero.label', 'Banner: small gold line'),
      t('home.hero.title', 'Banner: big title'),
      ta('home.hero.intro', 'Banner: introduction'),
      img('home.hero.image', 'Banner photo', 'Wide (landscape) photo works best, at least 2000 px wide.'),
      t('home.hero.caption', 'Banner: photo caption', 'Small text at the bottom right. Leave empty to hide.'),
      { k: 'home.credentials', label: 'Credentials strip', type: 'list', itemLabel: 'credential', titleKey: 'value', fields: [t('value', 'Big text', 'e.g. PhD'), t('detail', 'Detail')] },
      t('home.about.label', 'About: small line'),
      t('home.about.title', 'About: title'),
      ta('home.about.lead', 'About: first paragraph'),
      ta('home.about.body', 'About: second paragraph'),
      img('home.about.image', 'About: portrait'),
      t('home.practiceTitle', 'Practice areas: title'),
      ta('home.practiceIntro', 'Practice areas: introduction'),
      { k: 'home.practice', label: 'Practice areas', type: 'list', itemLabel: 'practice area', fields: titleDesc },
      t('home.recordTitle', 'Photo band: title'),
      { k: 'home.record', label: 'Photo band (dark blue)', type: 'list', itemLabel: 'photo', fields: [img('image', 'Photo'), ...titleDesc] },
      t('home.experienceTitle', 'Experience: title', 'The experience entries themselves are edited in the "Experience" tab.'),
      t('home.experienceIntro', 'Experience: introduction'),
      t('home.educationTitle', 'Education: title'),
      { k: 'home.education', label: 'Education and research', type: 'list', itemLabel: 'degree', fields: [t('label', 'Small line', 'e.g. PhD, World Economy · RUDN University'), t('title', 'Title'), ta('detail', 'Detail'), url('link', 'Link (optional)'), t('linkLabel', 'Link text')] },
      img('home.educationImage', 'Education: photo'),
      t('home.languagesTitle', 'Languages: title', 'The languages themselves are in the "Languages & regions" tab.'),
      ta('home.languagesIntro', 'Languages: introduction'),
      t('home.regionsTitle', 'Regions: title'),
      ta('home.regionsIntro', 'Regions: introduction'),
      t('home.whyTitle', '"Why choose" title'),
      { k: 'home.why', label: '"Why choose" points', type: 'list', itemLabel: 'point', fields: titleDesc },
      { k: 'home.testimonials', label: 'Client testimonials', type: 'list', itemLabel: 'testimonial', titleKey: 'name', hint: 'Only real quotes, with the client’s permission. The section is hidden while empty.', fields: [ta('quote', 'Quote'), t('name', 'Name'), t('role', 'Role and company')] },
      t('home.galleryTitle', 'Gallery: title'),
      { k: 'home.gallery', label: 'Gallery photos', type: 'list', itemLabel: 'photo', titleKey: 'alt', hint: 'The first three form the large layout; extra photos appear below them.', fields: [img('', 'Photo')] },
    ],
  },
  {
    id: 'experience', label: 'Experience', page: '/experience',
    fields: [
      ...pageHead.map((f) => ({ ...f, k: `experience.${f.k}` })),
      { k: 'experience.items', label: 'Positions', type: 'list', itemLabel: 'position', titleKey: 'role', hint: 'Shown on the Experience page and the home page, in this order (newest first).', fields: [t('when', 'Dates', 'e.g. 2024 – present'), t('role', 'Position'), t('org', 'Organisation'), { k: 'points', label: 'Key points', type: 'strings', itemLabel: 'point' }] },
    ],
  },
  {
    id: 'skills', label: 'Expertise', page: '/skills',
    fields: [
      ...pageHead.map((f) => ({ ...f, k: `skills.${f.k}` })),
      t('skills.coreTitle', 'Competencies: title'),
      { k: 'skills.core', label: 'Core competencies', type: 'list', itemLabel: 'competency', fields: titleDesc },
      { k: 'skills.solutions', label: 'Featured services (with photo)', type: 'list', itemLabel: 'service', fields: [...titleDesc, img('image', 'Photo'), { k: 'points', label: 'Steps', type: 'list', itemLabel: 'step', fields: titleDesc }] },
      t('skills.regionsTitle', 'Regions and industries: title'),
      { k: 'skills.regions', label: 'Regions and industries', type: 'list', itemLabel: 'column', titleKey: 'region', fields: [t('region', 'Heading'), { k: 'items', label: 'Items', type: 'strings', itemLabel: 'item' }] },
    ],
  },
  {
    id: 'clients', label: 'Clients', page: '/clients',
    fields: [
      ...pageHead.map((f) => ({ ...f, k: `clients.${f.k}` })),
      t('clients.typesTitle', 'Client types: title'),
      { k: 'clients.types', label: 'Client types', type: 'list', itemLabel: 'client type', fields: titleDesc },
      ta('clients.quote', 'Quote (dark band)'),
      t('clients.quoteAuthor', 'Quote author'),
      t('clients.regionsTitle', 'Regions: title'),
      ta('clients.regionsText', 'Regions: text'),
    ],
  },
  {
    id: 'research', label: 'Research', page: '/research',
    fields: [
      ...pageHead.map((f) => ({ ...f, k: `research.${f.k}` })),
      ta('research.intro', 'Introduction'),
      { k: 'research.items', label: 'Research and publications', type: 'list', itemLabel: 'publication', hint: 'Add articles, papers and theses here. Newest first.', fields: [t('label', 'Type', 'e.g. Journal article · Law'), t('title', 'Title'), ta('subtitle', 'Subtitle or abstract (optional)'), t('meta', 'Date / journal'), url('link', 'Link (optional)'), t('linkLabel', 'Link text', 'e.g. Read the article')] },
      t('research.galleryTitle', 'Photo section: title'),
      t('research.galleryText', 'Photo section: text'),
      { k: 'research.gallery', label: 'Photos', type: 'list', itemLabel: 'photo', titleKey: 'alt', fields: [img('', 'Photo')] },
    ],
  },
  {
    id: 'books', label: 'Books', page: '/books',
    fields: [
      ...pageHead.map((f) => ({ ...f, k: `books.${f.k}` })),
      { k: 'books.items', label: 'Published books', type: 'list', itemLabel: 'book', hint: 'Once a book is added it is shown with its cover at the top of the page.', fields: [t('title', 'Title'), t('year', 'Year'), t('publisher', 'Publisher'), ta('desc', 'Description'), img('cover', 'Cover image'), url('link', 'Where to buy or read (optional)')] },
      t('books.upcomingTitle', '"In preparation": title', 'Leave empty to hide this part.'),
      ta('books.upcomingLead', '"In preparation": text'),
      ta('books.upcomingText', '"In preparation": second text'),
    ],
  },
  {
    id: 'contact', label: 'Contact page', page: '/contact',
    fields: [
      ...pageHead.map((f) => ({ ...f, k: `contact.${f.k}` })),
      t('contact.formTitle', 'Form title'),
      ta('contact.practiceText', 'Practice areas (side column)'),
      ta('contact.address', 'Office address (optional)', 'Leave empty to hide.'),
    ],
  },
  {
    id: 'lists', label: 'Languages & regions', page: '/',
    fields: [
      { k: 'languages', label: 'Languages', type: 'list', itemLabel: 'language', titleKey: 'name', fields: [t('name', 'Language'), t('level', 'Level (optional)', 'e.g. Native, C1')] },
      { k: 'regions', label: 'Regions', type: 'strings', itemLabel: 'region' },
    ],
  },
  {
    id: 'footer', label: 'Footer', page: '/',
    fields: [t('footer.title', 'Call to action: title'), ta('footer.text', 'Call to action: text'), ta('footer.about', 'Short description'), ta('footer.quote', 'Quote', 'Leave empty to hide.')],
  },
]
