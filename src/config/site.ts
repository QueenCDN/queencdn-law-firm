/**
 * Site configuration — the ONLY file to edit when starting a new project.
 * Everything SEO-related (meta tags, Open Graph, schema.org, sitemap, robots.txt) reads from here.
 */

export type BusinessType =
  | 'Organization'
  | 'LocalBusiness'
  | 'Dentist'
  | 'MedicalClinic'
  | 'BeautySalon'
  | 'HairSalon'
  | 'Restaurant'
  | 'CafeOrCoffeeShop'
  | 'RealEstateAgent'
  | 'Hotel'
  | 'LodgingBusiness'
  | 'HomeAndConstructionBusiness'
  | 'GeneralContractor'
  | 'EducationalOrganization'
  | 'ExerciseGym'
  | 'SportsActivityLocation'
  | 'LegalService'
  | 'Attorney'
  | 'SoftwareApplication';

export const site = {
  /** Brand name, used in titles and schema.org */
  name: 'Sterling & Co.',
  /** Production URL without trailing slash */
  url: 'https://sterling-fonerge.netlify.app',
  /** Title pattern: %s is replaced with the page title */
  titleTemplate: '%s — Sterling & Co.',
  /** Default title for the home page */
  defaultTitle: 'Sterling & Co. — Law Firm in London for Business and Private Clients',
  /** Default meta description (140–160 characters) */
  description:
    'Sterling & Co. is a London law firm for business and private clients: company law, property deals, immigration and family law. Book a confidential consultation.',
  /** HTML lang attribute */
  lang: 'en',
  /** Open Graph locale */
  locale: 'en_GB',
  /** Default social preview image (1200×630), path inside /public */
  ogImage: '/og-default.png',
  /** Theme color for mobile browsers */
  themeColor: '#13233A',
  /** Paths that get noindex and are excluded from the sitemap */
  noindexPaths: ['/thanks', '/404'],

  /** Founding year, shown in the header wordmark and footer */
  founded: 1998,

  /** Business info for schema.org */
  business: {
    type: 'LegalService' as BusinessType,
    legalName: 'Sterling & Co. Solicitors LLP',
    phone: '+44 20 7946 0318',
    email: 'consult@sterlingco.law',
    priceRange: '£££',
    address: {
      street: '27 Harcourt Row',
      city: 'London',
      region: 'Greater London',
      postalCode: 'WC1R 4HA',
      country: 'GB', // ISO country code
    },
    geo: {
      lat: 51.5196,
      lng: -0.1149,
    },
    /** schema.org opening hours */
    openingHours: ['Mo-Fr 09:00-18:30'],
    /** Human-readable hours for the site */
    hoursLabel: [
      { days: 'Monday – Friday', time: '9:00 – 18:30' },
      { days: 'Saturday', time: 'By appointment' },
      { days: 'Sunday', time: 'Closed' },
    ],
  },

  /** Social profiles for schema.org sameAs. Not used: this is a demo site for client presentations. */
  social: {} as Record<string, string>,
};

export type Site = typeof site;
