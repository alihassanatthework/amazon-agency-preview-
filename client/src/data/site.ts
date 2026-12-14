/** Verified company facts — blueprint §2.1, from BLAZON's own sales deck. */
export const site = {
  name: 'BLAZON',
  domain: 'blazonpros.com',
  phone: '801-367-3498',
  phoneHref: 'tel:+18013673498',
  email: 'blakegale@blazonpros.com',
  hours: 'Monday to Friday, 9am–5pm Mountain Time',
  founder: 'Blake Gale',
  mission:
    'At BLAZON, our mission is to exceed client expectations by immersing ourselves in their business, gaining a deep understanding of their needs, and delivering tailored strategies for maximizing growth on Amazon.',
  disclaimer: 'Not affiliated with or endorsed by Amazon.com, Inc.',
} as const;

/**
 * BLAZON's public listing on Amazon's Service Provider Network.
 *
 * This is the only Amazon credential the company holds that a reviewer can
 * independently check, and the absence of a checkable credential is what four
 * Solution Provider applications were rejected for.
 *
 * It is a directory listing, not an endorsement. Amazon lists vetted providers
 * on the network but does not endorse them, which is why `site.disclaimer`
 * still appears on every page — the two statements do not conflict. Describe
 * this as a "listed provider"; never as an approved, certified or official
 * Amazon partner, which would be both unverifiable and contradicted by the
 * disclaimer directly beneath it.
 */
export const spn = {
  url: 'https://sellercentral.amazon.com/tsba/provider-details/Account%20Management/858b5eec-64fa-4009-ba8a-321a2b55503e?ref_=sc_spn_blst_bdt-858b5eec&localeSelection=en_US&sellFrom=US&sellIn=US',
  label: "Listed on Amazon's Service Provider Network",
  category: 'Account Management',
  region: 'United States',
} as const;

export const serviceNav = [
  { slug: 'account-setup',          title: 'Account Setup',          icon: 'settings' },
  { slug: 'listing-optimization',   title: 'Listing Optimization',   icon: 'brand-image' },
  { slug: 'account-health',         title: 'Account Health',         icon: 'rudder' },
  { slug: 'advertising-marketing',  title: 'Advertising & Marketing', icon: 'marketing' },
  { slug: 'value-adds',             title: 'Value Adds',             icon: 'increase' },
  { slug: 'team-trainings',         title: 'Team Trainings',         icon: 'network' },
] as const;

export const aboutNav = [
  { to: '/about',   label: 'About BLAZON' },
  { to: '/team',    label: 'Our Team' },
  { to: '/contact', label: 'Contact' },
] as const;
