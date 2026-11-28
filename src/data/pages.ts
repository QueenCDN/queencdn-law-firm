/** Page intros and meta descriptions (140–160 characters each) */
export const pages = {
  home: {
    description:
      'Sterling & Co. is a London law firm for business and private clients: company law, property deals, immigration and family law. Book a confidential consultation.',
  },
  practiceAreas: {
    title: 'Practice Areas',
    description:
      'Corporate, real estate, immigration, family, dispute resolution and private client law. See what Sterling & Co. handles in London and how our fees work.',
    label: 'Practice areas',
    heading: 'Legal help for the moments that matter',
    intro:
      'Each practice is led by a partner with at least fifteen years of experience. Choose an area to see typical situations, how we work and our fee format.',
    imageAlt: 'Bronze statue of Lady Justice, blindfolded, holding the scales',
  },
  practiceArea: {
    label: 'Practice area',
    feesLabel: 'Fees',
    helpLabel: 'What we help with',
    helpTitle: 'Matters we handle every week',
    situationsLabel: 'Typical situations',
    situationsTitle: 'Clients usually come to us when',
    processLabel: 'How we work',
    processTitle: 'From first call to signed papers',
    casesLabel: 'Related cases',
    casesTitle: 'Recent results in this area',
    formLabel: 'Consultation',
    formTitle: 'Tell us about your matter',
    formText: 'A lawyer from this practice will read your request and contact you within one working day. Everything you share is confidential.',
    phoneLabel: 'Prefer to talk now?',
  },
  cases: {
    title: 'Case Results',
    description:
      'Selected case results from Sterling & Co.: shareholder disputes, visas, property deals, debt recovery and estates. The situation, what we did and the outcome.',
    label: 'Case results',
    heading: 'The situation, what we did, the result',
    intro:
      'Every matter is different, and past results do not guarantee future outcomes. These cases show how we think and how we work. Client names are kept confidential.',
    imageAlt: 'Man in a blue shirt signing papers with a pen at a desk',
    labels: { client: 'Client', situation: 'Situation', action: 'What we did', result: 'Result' },
    disclaimer:
      'Details have been changed to protect client confidentiality. Past results do not guarantee a similar outcome in your matter.',
  },
  team: {
    title: 'Our Lawyers',
    description:
      'Meet the lawyers of Sterling & Co.: partners and associates in corporate, property, immigration, family and private client law. Six languages spoken in London.',
    label: 'The team',
    heading: 'Small enough to know your name',
    intro:
      'Five lawyers, six languages and more than a hundred years of combined experience. Your matter is always led by one of the people below.',
    labels: { areas: 'Practice areas', languages: 'Languages', education: 'Education', admitted: 'Admitted' },
  },
  blog: {
    title: 'Insights',
    description:
      'Legal guides and updates from Sterling & Co.: buying property in London, shareholder agreements, UK immigration and prenuptial agreements, in plain English.',
    label: 'Insights',
    heading: 'Legal guides in plain English',
    intro: 'Short, practical articles written by our lawyers. General information only, not legal advice for your specific situation.',
    readMore: 'Read the article',
  },
  post: {
    backLabel: 'All insights',
    authorLabel: 'Written by',
    disclaimer:
      'This article is general information, not legal advice. The law may have changed since publication. Speak to a lawyer about your specific situation.',
    ctaTitle: 'Questions about your own situation?',
    ctaText: 'Book a consultation and get a written answer from the lawyer who wrote this article or a colleague in the same practice.',
  },
  consultation: {
    title: 'Book a Consultation',
    description:
      'Book a confidential consultation with Sterling & Co. Tell us about your situation and a lawyer will contact you within one working day to arrange a meeting.',
    label: 'Consultation',
    heading: 'Tell us what happened. We will take it from there.',
    intro:
      'Fill in the form and a lawyer, not an assistant, will contact you within one working day. Everything you share is confidential.',
    facts: [
      { title: '45 minutes', text: 'In our Holborn office or by video call' },
      { title: '£150 fixed', text: 'Deducted from the fee if you instruct us' },
      { title: 'Within 48 hours', text: 'Usual time to the first meeting' },
    ],
    directLabel: 'Prefer to call or write?',
    formTitle: 'Your request',
    formText: 'All fields are required. It takes about two minutes.',
  },
  contacts: {
    title: 'Contacts',
    description:
      'Visit Sterling & Co. at 27 Harcourt Row, Holborn, London WC1R 4HA. Office hours, phone, email and directions from Chancery Lane and Holborn stations.',
    label: 'Contacts',
    heading: 'Our office in Holborn',
    intro: 'Five minutes on foot from Chancery Lane and Holborn stations. Meetings by appointment.',
    directions: [
      { title: 'Underground', text: 'Chancery Lane (Central line), 4 minutes. Holborn (Central and Piccadilly lines), 7 minutes.' },
      { title: 'Parking', text: 'Public car park on Saffron Hill, 6 minutes on foot. Our street is in the Congestion Charge zone.' },
      { title: 'Access', text: 'Step-free entrance and lift to all floors. Please tell us in advance if you need assistance.' },
    ],
    labels: { address: 'Address', phone: 'Phone', email: 'Email', hours: 'Office hours' },
    mapTitle: 'Map of the Sterling & Co. office area in Holborn, London',
    mapLink: 'Open a larger map',
    directionsLabel: 'Getting here',
    directionsTitle: 'Finding the office',
  },
  notFound: {
    title: 'Page Not Found',
    description:
      'This page of the Sterling & Co. website does not exist or has moved. Return to the home page, browse our practice areas or book a consultation with a lawyer.',
    label: 'Error 404',
    heading: 'This page could not be found',
    text: 'The link may be out of date or the page has moved. Here are some useful places to continue.',
    links: [
      { label: 'Home page', href: '/' },
      { label: 'Practice areas', href: '/practice-areas' },
      { label: 'Case results', href: '/cases' },
      { label: 'Contacts', href: '/contacts' },
    ],
  },
  thanks: {
    title: 'Thank You',
    description:
      'Thank you for contacting Sterling & Co. A lawyer will review your request and contact you within one working day to arrange your confidential consultation.',
    label: 'Request received',
    nextLabel: 'While you wait',
    next: [
      { text: 'See how we handled similar matters', label: 'Case results', href: '/cases' },
      { text: 'Read short guides written by our lawyers', label: 'Insights', href: '/blog' },
      { text: 'Find the office and plan your visit', label: 'Contacts', href: '/contacts' },
    ],
  },
};

/** Shown under practice area pages and on the home page */
export const consultationCta = {
  label: 'Consultation',
  title: 'Not sure where your case fits?',
  text: 'Describe your situation in a few lines. A partner will read it and tell you honestly whether we can help.',
  button: { label: 'Book a consultation', href: '/consultation' },
};
