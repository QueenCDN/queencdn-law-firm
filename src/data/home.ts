/** Home page content */
export const hero = {
  eyebrow: 'London law firm · Est. 1998',
  titleStart: 'Clear legal answers.',
  titleAccent: 'Strong protection.',
  text: 'Company law, property, immigration and family matters for business owners, investors and international clients. Straight advice, fixed fees where possible, and a partner who knows your file.',
  primary: { label: 'Book a consultation', href: '/consultation' },
  secondary: { label: 'Our practice areas', href: '/practice-areas' },
  note: 'First consultation within 48 hours. Advice in English, Russian, Turkish, Arabic, French and Italian.',
  points: [
    { value: 'Partner-led', label: 'Every matter, from day one' },
    { value: 'Fixed fees', label: 'Or a clear written estimate' },
    { value: 'Six languages', label: 'Spoken in the office' },
  ],
  imageAlt: 'Old law library with leather-bound volumes and a marble bust on the shelves',
};

export const stats = [
  { value: '28', label: 'years in practice', note: 'Founded in Holborn in 1998' },
  { value: '1,900+', label: 'matters closed', note: 'Deals, applications and disputes' },
  { value: '94%', label: 'disputes settled before trial', note: 'Over the last five years' },
  { value: '40+', label: 'countries our clients come from', note: 'Six languages spoken in the office' },
];

export const steps = [
  {
    title: 'First consultation',
    text: 'A 45-minute meeting in the office or by video. You explain the situation, we ask the right questions.',
  },
  {
    title: 'Written plan and fee',
    text: 'Within two working days you receive the options, the risks and a fixed fee or clear estimate.',
  },
  {
    title: 'We do the work',
    text: 'One responsible lawyer leads your matter. You get short updates at every important step.',
  },
  {
    title: 'Result and next steps',
    text: 'The deal is closed or the dispute resolved. We tell you what to watch for in the future.',
  },
];

export const sections = {
  practice: {
    label: 'Practice areas',
    title: 'Six areas of law, one standard of care',
    text: 'We focus on the questions our clients face most often: building a business, buying property, moving to the UK and protecting their families.',
    link: { label: 'All practice areas', href: '/practice-areas' },
  },
  stats: { label: 'In numbers' },
  cases: {
    label: 'Case results',
    title: 'Results we can put a number on',
    text: 'A selection of recent matters. Client names are kept confidential.',
    link: { label: 'All case results', href: '/cases' },
  },
  process: {
    label: 'How we work',
    title: 'Four steps, no surprises',
    text: 'You always know who is working on your matter, what happens next and what it will cost.',
  },
  team: {
    label: 'The team',
    title: 'Partners who answer the phone themselves',
    text: 'Every matter is led by a partner or senior associate, not passed down the line.',
    link: { label: 'Meet the team', href: '/team' },
  },
  reviews: {
    label: 'Client reviews',
    title: 'What our clients say',
    text: 'Shared with permission. Initials only, because discretion is part of the job.',
  },
  cta: {
    label: 'Consultation',
    titleStart: 'A clear answer starts',
    titleAccent: 'with one conversation.',
    text: 'Tell us briefly what happened. A lawyer, not an assistant, will read your request and call you back within one working day.',
    phoneLabel: 'Or call the office',
  },
};
