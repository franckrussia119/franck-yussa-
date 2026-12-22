// ---------------------------------------------------------------------------
// Default content of the site. Everything here can be changed from the admin
// page (/admin); saved changes are stored in DATA_DIR/content.json and take
// priority over these defaults. Anything never edited keeps the value below.
// ---------------------------------------------------------------------------

export type Img = { src: string; pos?: string; alt?: string }
export type Experience = { when: string; role: string; org: string; points: string[] }

export const DEFAULT_CONTENT = {
  site: {
    name: 'Dr. Frank-Valere Yussa',
    nameWithDegree: 'Frank-Valere Yussa, PhD',
    tagline: 'Law, economics and finance',
    url: 'https://frankyussa.com',
    email: 'franckvaleur@gmail.com',
    phone: '',
    seoDescription:
      'Dr. Frank-Valere Yussa, PhD: corporate lawyer, economist and investment banker advising on cross-border transactions, deal negotiations and regulatory matters between Africa, Russia, Europe and Latin America.',
    social: { linkedin: '', facebook: '', instagram: '', x: '', youtube: '' },
    ctaLabel: 'Book a consultation',
  },

  footer: {
    title: 'Planning a deal that crosses borders?',
    text: 'Tell me about the transaction, the jurisdictions involved and your timeline. I reply personally.',
    about: 'Corporate lawyer, economist and investment banker advising on transactions between Africa, Russia, Europe and Latin America.',
    quote: '“So do not fear, for I am with you; do not be dismayed, for I am your God.” Isaiah 41:10',
  },

  home: {
    hero: {
      label: 'Corporate lawyer and economist',
      title: 'Dr. Frank-Valere Yussa',
      intro: 'Cross-border legal and financial counsel for companies, investors and governments doing business between Africa, Russia, Europe and Latin America.',
      image: { src: '/images/hero-defence-wide.jpg', pos: '', alt: 'Dr. Frank-Valere Yussa defending his doctoral dissertation at RUDN University' } as Img,
      caption: 'Doctoral defence, RUDN University, Moscow, 8 October 2026',
    },
    credentials: [
      { value: 'PhD', detail: 'World Economy, RUDN University. Defended October 2026.' },
      { value: 'LLM', detail: 'Corporate Law, Banking & Finance. Graduated with honours.' },
      { value: 'MBA', detail: 'International Finance & Banking. Best graduate, RUDN Business School.' },
      { value: '9 languages', detail: 'Including English, French, Russian and Spanish.' },
    ],
    about: {
      label: 'About Dr. Yussa',
      title: 'An economist’s judgement with a corporate lawyer’s rigour',
      lead: 'Every legal decision moves money, markets and relationships. Dr. Frank-Valere Yussa structures deals with both in view, so they hold up in court and make sense on the balance sheet.',
      body: 'A Cameroonian lawyer and economist based in Moscow, he founded The Noub’s Law & Advisory to advise companies, investors and embassies on transactions between Africa, Russia, Europe and Latin America, in nine languages.',
      image: { src: '/images/frank-portrait-lounge.jpg', pos: 'center 22%', alt: 'Dr. Frank-Valere Yussa in a blue ndop-print suit' } as Img,
    },
    practiceTitle: 'Practice areas',
    practiceIntro: 'Six areas of work, often combined in a single transaction. Each is led personally, from first assessment to closing.',
    practice: [
      { title: 'Cross-border mergers & acquisitions', desc: 'Structuring and executing acquisitions across jurisdictions, with particular depth in the Africa, Europe and Latin America corridors. From due diligence to closing, with the regulatory work handled along the way.' },
      { title: 'Advisory & deal negotiations', desc: 'Strategic advice to corporations, investors and institutions, and hands-on negotiation from the first term sheet to signing, protecting value and the relationship on both sides of the table.' },
      { title: 'Corporate finance & banking law', desc: 'Financing structures, banking regulation, IPOs and leveraged buyouts, with the legal requirements and the financial objectives worked out together rather than in sequence.' },
      { title: 'International contracts', desc: 'Negotiating and drafting joint ventures, partnership and commercial agreements between parties in different legal systems.' },
      { title: 'Regulatory compliance & due diligence', desc: 'Legal and financial due diligence for cross-border investments, and a clear route through regulators in emerging and developed markets.' },
      { title: 'Embassy & diplomatic advisory', desc: 'Counsel to diplomatic missions on commercial law, bilateral agreements and international trade matters.' },
    ],
    recordTitle: 'On the record, from forums to national broadcast',
    record: [
      { image: { src: '/images/speaking-mic.jpg', pos: 'center 20%', alt: 'Dr. Frank-Valere Yussa addressing a business forum' } as Img, title: 'Keynotes and panels', desc: 'Speaking to investors and policymakers on market access at international business forums.' },
      { image: { src: '/images/press-interview.jpg', pos: 'center 20%', alt: 'Dr. Frank-Valere Yussa interviewed by the press' } as Img, title: 'Broadcast and press', desc: 'Interviewed on national television on foreign investment and legal reform.' },
      { image: { src: '/images/defence-podium-portrait.jpg', pos: 'center 35%', alt: 'Dr. Frank-Valere Yussa defending his doctoral dissertation at RUDN University' } as Img, title: 'Doctoral defence', desc: 'Defending his dissertation on foreign capital in Cameroon before the RUDN University dissertation council.' },
    ],
    experienceTitle: 'Experience',
    experienceIntro: 'Practice, teaching and industry, across four regions.',
    educationTitle: 'Education and research',
    education: [
      { label: 'PhD, World Economy · RUDN University', title: 'The Influence of Foreign Capital on the Socio-Economic Development of Cameroon', detail: 'Defended 8 October 2026.', link: 'https://www.rudn.ru/science/dissovet/dissertacionnye-sovety/pds-0600001/a2ac5e82-5d6c-4b0a-b367-becdb77b1058', linkLabel: 'Dissertation council page' },
      { label: 'PhD research, Private International Law', title: 'Cross-Border Payments Integrity under AfCFTA', detail: 'A private international law analysis of e-procurement and beneficial ownership transparency in Cameroon, Nigeria, Ghana, South Africa and Mozambique.', link: '', linkLabel: '' },
      { label: 'LLM', title: 'Corporate Law, Banking & Finance', detail: 'Graduated with honours.', link: '', linkLabel: '' },
      { label: 'MBA', title: 'International Finance & Banking', detail: 'Best graduate, RUDN Business School.', link: '', linkLabel: '' },
    ],
    educationImage: { src: '/images/defence-podium-portrait.jpg', pos: 'center 40%', alt: 'Presenting the dissertation at RUDN University' } as Img,
    languagesTitle: 'Languages',
    languagesIntro: 'Negotiations and documents handled in the counterpart’s own language where possible.',
    regionsTitle: 'Regions',
    regionsIntro: 'Mandates and counterparties across five regions, with a base in Moscow.',
    whyTitle: 'Why corporations choose Dr. Yussa',
    why: [
      { title: 'Partner-level access', desc: 'No junior associates in between. Every engagement, from the first call to the final signature, is handled personally.' },
      { title: 'Law that speaks finance', desc: 'Legal structuring and financial modelling under one roof, so deals are built to close, not only to survive review.' },
      { title: 'Proven across borders', desc: 'A decade of work spanning Africa, Russia, Europe and Latin America means fewer surprises when a deal enters unfamiliar territory.' },
    ],
    testimonials: [] as { quote: string; name: string; role: string }[],
    galleryTitle: 'In the room',
    gallery: [
      { src: '/images/frank-stairs-duo.jpg', pos: 'center 30%', alt: 'Dr. Frank-Valere Yussa with a colleague' },
      { src: '/images/defence-panel.jpg', pos: '42% 60%', alt: 'With members of the RUDN University dissertation council' },
      { src: '/images/defence-podium-wide.jpg', pos: 'center', alt: 'Presenting research findings to the dissertation council' },
    ] as Img[],
  },

  languages: [
    { name: 'English', level: 'Native' },
    { name: 'French', level: 'C1' },
    { name: 'Russian', level: 'C2' },
    { name: 'Spanish', level: 'C1' },
    { name: 'Arabic', level: 'A2' },
    { name: 'Ukrainian', level: '' },
    { name: 'Pidgin', level: '' },
    { name: 'Fefe’e', level: '' },
    { name: 'Bafaw', level: '' },
  ],
  regions: ['Africa', 'Russia & CIS', 'Eastern Europe', 'Western Europe', 'Latin America'],

  experience: {
    title: 'Experience',
    subtitle: 'A decade at the intersection of law, finance and diplomacy.',
    image: { src: '/images/rudn-university.jpg', pos: 'center 25%', alt: '' } as Img,
    items: [
      { when: '2024 – present', role: 'Founding Partner', org: "The Noub's Law & Advisory", points: ['Leads cross-border negotiations across Africa, Europe, Eastern Europe and Latin America', 'Legal consultant to several embassies in Russia on commercial law, bilateral agreements and regulatory matters', 'Coordinates complex corporate obligations across multiple jurisdictions'] },
      { when: '2022 – 2023', role: 'Teaching Assistant', org: "Peoples' Friendship University of Russia (RUDN)", points: ['Institutional Economy and Finance for BBA students', 'General Economy with a pharmaceutical focus for medical students'] },
      { when: '2022', role: 'Market Research Analyst & Area Sales Manager', org: 'Smart Group pl sp. z o.o.', points: ['Market analysis and strategic positioning across Central and Eastern Europe', 'High-profile client acquisition and relationship management', 'Represented the company at major industry events, including SIAL Paris and ANUGA Germany'] },
    ] as Experience[],
  },

  skills: {
    title: 'Expertise',
    subtitle: 'Corporate law and finance for transactions that cross borders, led personally from first assessment to closing.',
    image: { src: '/images/frank-office-blue-suit.jpg', pos: 'center 8%', alt: '' } as Img,
    coreTitle: 'Core competencies',
    core: [
      { title: 'Mergers & acquisitions', desc: 'Structuring and executing cross-border acquisitions from first due diligence to closing, with the regulatory work in each jurisdiction handled along the way and the structure built around the client’s objectives.' },
      { title: 'Advisory & deal negotiations', desc: 'Strategic advisor to corporations, investors and public institutions. Leads negotiations end to end, from opening positions and term sheets to final agreement, aiming for outcomes that last.' },
      { title: 'Corporate finance law', desc: 'Financing structures, capital raising and financial regulatory compliance, including equity offerings, debt financing and hybrid instruments.' },
      { title: 'Banking & financial regulation', desc: 'Banking law and financial-services regulation across international markets, keeping clients compliant without slowing growth.' },
      { title: 'Private international law', desc: 'Conflict of laws, international jurisdiction and cross-border legal frameworks, the subject of his doctoral research under AfCFTA.' },
      { title: 'Contract negotiation & drafting', desc: 'International commercial agreements, joint ventures, partnerships and multi-party contracts that protect the client and keep the relationship workable.' },
      { title: 'Due diligence', desc: 'Legal and financial due diligence for cross-border investments and acquisitions: risks identified, opportunities found, and findings a board can act on.' },
    ],
    solutions: [
      {
        title: 'Initial public offerings',
        desc: 'Guiding companies through an IPO, from pre-listing structuring to prospectus and listing requirements, with the legal and financial workstreams coordinated as one.',
        image: { src: '/images/rudn-university.jpg', pos: 'center 25%', alt: '' } as Img,
        points: [
          { title: 'Pre-IPO restructuring', desc: 'Corporate structure and governance ready for public markets' },
          { title: 'Prospectus and compliance', desc: 'Preparing and reviewing prospectuses and registration documents' },
          { title: 'Underwriting', desc: 'Negotiating underwriting agreements and deal structure' },
          { title: 'After listing', desc: 'Setting up ongoing reporting and governance obligations' },
        ],
      },
      {
        title: 'Leveraged buyouts',
        desc: 'Structuring and executing leveraged buyouts, including financing, security packages and regulatory compliance across jurisdictions.',
        image: { src: '/images/stairs-colleague.jpg', pos: 'center 25%', alt: '' } as Img,
        points: [
          { title: 'Financing architecture', desc: 'Capital structures combining senior and subordinated debt' },
          { title: 'Security and collateral', desc: 'Drafting and negotiating security agreements' },
          { title: 'Risk assessment', desc: 'Legal and financial due diligence on the target' },
          { title: 'Acquisition agreement', desc: 'Purchase agreements, representations and warranties' },
        ],
      },
    ],
    regionsTitle: 'Regions and industries',
    regions: [
      { region: 'Africa', items: ['Emerging-market investment', 'Infrastructure and development projects', 'Multi-jurisdictional compliance, including AfCFTA', 'International trade agreements'] },
      { region: 'Russia, Europe & Eastern Europe', items: ['Russia–Europe and Russia–Africa business corridors', 'Eastern European market entry', 'EU regulatory compliance', 'Pan-European transactions'] },
      { region: 'Latin America', items: ['Cross-border transaction structuring', 'Market entry strategy', 'Regulatory navigation', 'Partnership and joint-venture agreements'] },
      { region: 'Industries', items: ['Financial services and banking', 'Pharmaceuticals and healthcare', 'International trade', 'Diplomatic and government relations', 'Technology', 'Real estate and infrastructure'] },
    ],
  },

  clients: {
    title: 'Clients',
    subtitle: 'Advising corporations, embassies, investors and entrepreneurs across Africa, Russia, Europe and Latin America.',
    image: { src: '/images/frank-handshake-bench.jpg', pos: 'center 40%', alt: '' } as Img,
    typesTitle: 'Who I work with',
    types: [
      { title: 'Corporations', desc: 'Expanding into new markets and needing one advisor who covers the legal and financial sides.' },
      { title: 'Investment funds & private equity', desc: 'Acquisitions, buyouts and due diligence in emerging markets.' },
      { title: 'Embassies & diplomatic missions', desc: 'Commercial law, bilateral agreements and trade matters.' },
      { title: 'Government & public institutions', desc: 'Regulatory frameworks, procurement and cross-border cooperation.' },
      { title: 'Entrepreneurs', desc: 'Structuring ventures that are built to scale across borders.' },
      { title: 'Technology companies', desc: 'Market entry, partnerships and international contracts.' },
    ],
    quote: 'Every engagement begins with the same principle: legal counsel divorced from economic reality is incomplete. My clients don’t just get a lawyer. They get a partner who understands the financial architecture behind every legal decision.',
    quoteAuthor: 'Frank-Valere Yussa, PhD',
    regionsTitle: 'Where clients are served',
    regionsText: 'Work is led from Moscow, with counterparties and mandates across five regions. Meetings take place in person or remotely, in the language that suits the client.',
  },

  research: {
    title: 'Research & publications',
    subtitle: 'Academic work where law meets economics: how cross-border legal frameworks shape, and are shaped by, global capital flows.',
    image: { src: '/images/defence-podium-wide.jpg', pos: 'center 40%', alt: '' } as Img,
    intro: 'Holding a doctorate in World Economy and pursuing doctoral research in Private International Law, Dr. Frank-Valere Yussa studies the questions his clients face in practice: what foreign capital does to a developing economy, and how payments and procurement can be kept clean as Africa’s continental free trade area takes shape.',
    items: [
      { label: 'PhD dissertation · Economics', title: 'The Influence of Foreign Capital on the Socio-Economic Development of Cameroon', subtitle: 'Candidate of Economic Sciences, specialty 5.2.5 World Economy. RUDN University Dissertation Council PDS 0600.001.', meta: 'Defended 8 October 2026', link: 'https://www.rudn.ru/science/dissovet/dissertacionnye-sovety/pds-0600001/a2ac5e82-5d6c-4b0a-b367-becdb77b1058', linkLabel: 'View on the RUDN University dissertation council page' },
      { label: 'PhD research · Law', title: 'Cross-Border Payments Integrity under AfCFTA', subtitle: 'A Private International Law Analysis of E-Procurement and Beneficial Ownership Transparency in Cameroon, Nigeria, Ghana, South Africa, and Mozambique.', meta: 'Private International Law · 2025 – 2027', link: '', linkLabel: '' },
      { label: 'LLM thesis', title: 'Corporate Law, Banking & Finance', subtitle: '', meta: 'Graduated with honours', link: '', linkLabel: '' },
      { label: 'MBA thesis', title: 'International Finance & Banking', subtitle: '', meta: 'Best graduate, RUDN Business School', link: '', linkLabel: '' },
    ],
    galleryTitle: 'Doctoral defence',
    galleryText: 'RUDN University, Moscow, 8 October 2026.',
    gallery: [
      { src: '/images/defence-podium-portrait.jpg', pos: 'center 35%', alt: 'Presenting the dissertation at the RUDN University podium' },
      { src: '/images/defence-podium-wide-2.jpg', pos: 'center', alt: 'Presenting research findings to the dissertation council' },
      { src: '/images/defence-panel.jpg', pos: '42% 60%', alt: 'With members of the RUDN University dissertation council' },
    ] as Img[],
  },

  books: {
    title: 'Books',
    subtitle: 'Forthcoming publications.',
    image: { src: '/images/graduation-seated.jpg', pos: 'center 30%', alt: '' } as Img,
    items: [] as { title: string; year: string; publisher: string; desc: string; cover: Img; link: string }[],
    upcomingTitle: 'In preparation',
    upcomingLead: 'Dr. Frank-Valere Yussa is writing on international corporate law, cross-border transactions and economic development in emerging markets, drawing on his doctoral research on foreign capital in Cameroon and on payments integrity under the African Continental Free Trade Area.',
    upcomingText: 'To be told when the first title is published, or to discuss a speaking or publishing invitation, get in touch.',
  },

  contact: {
    title: 'Contact',
    subtitle: 'Tell me about your cross-border matter. I reply personally, usually within two working days.',
    image: { src: '/images/frank-hero-moscow.jpg', pos: 'center 35%', alt: '' } as Img,
    formTitle: 'Send a message',
    practiceText: 'Corporate law, investment banking, international transactions, advisory and deal negotiations, embassy advisory.',
    address: '',
  },
}

export type Content = typeof DEFAULT_CONTENT
