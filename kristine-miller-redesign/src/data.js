const A = 'https://kristinemillerhomes.com/__l5e/assets-v1'

export const SITE = 'https://kristinemillerhomes.com'
export const LOGO = `${SITE}/assets/km-monogram-zhv6w36q.png`
export const HERO = `${SITE}/assets/hero-city-to-sea-zIsd_-C1.jpg`
export const PORTRAIT = `${A}/cf18e1b9-ad89-449a-97cb-f1793e19ce3f/kristine-portrait-clean.jpg`
export const REALTRENDS = `${A}/be93deaa-0f92-4cec-b445-e741a1eb3644/realtrends-verified.jpg`
export const POOL = `${A}/000928f1-9ead-40ba-b281-3be7deb50015/pool-home-smooth.webp`

export const NAV = [
  ['About', '/about'],
  ['Sold & Leased', '/track-record'],
  ['Services', '/services'],
  ['Neighborhoods', '/neighborhoods'],
  ['Insights', '/insights'],
  ['Contact', '/contact'],
].map(([label, path]) => ({ label, href: SITE + path }))

export const MARQUEE = [
  'Brentwood',
  'Beverly Hills',
  'Pacific Palisades',
  'Santa Monica',
  'Malibu',
  'Century City',
  'Wilshire Corridor',
  'West Hollywood',
]

export const REVIEWS = [
  {
    quote:
      'Kristine was incredibly helpful in preparing our property and ultimately selling it during a very challenging time in Los Angeles following the fires. Her knowledge, perseverance, and patience throughout the entire process were truly appreciated. I would use her again and tell all my friends to do so as well.',
    name: 'Julee',
  },
  {
    quote:
      "I had the privilege of working with Kristine when she brought a buyer to me. She made the entire process run so smoothly. Her efficiency, true kindness, professionalism, integrity & happy energy made the entire process a dream experience. Since working with her, we've become lifelong friends. If you hire Kristine, you'll be wowed!",
    name: 'Sierra',
  },
]

export const WHY = [
  {
    n: '01',
    title: 'Connected Guidance',
    body: 'A deep Westside network and strong local relationships help clients move with clarity, confidence, and the right context.',
  },
  {
    n: '02',
    title: 'Personal Service. Trusted Representation.',
    body: 'Kristine stays directly involved, coordinating the details with care and keeping your priorities and privacy in focus.',
  },
  { n: '03', title: 'City to the Sea', body: 'Local perspective on the homes, neighborhoods, and places people love.' },
  {
    n: '04',
    title: 'Strategic Negotiation',
    body: 'Clear advice on price, terms, and timing, with every decision grounded in your priorities.',
  },
]

export const PROPERTIES = [
  ['Sold · Ocean Avenue', '$5,550,000', '603 Ocean Ave #2C', 'Santa Monica, CA 90402', '8c601617-eb32-464a-a59b-93c119574fc4/km-p1.jpg'],
  ['Sold', '$3,365,000', '11583 Sunshine Terrace', 'Studio City, CA 91604', '17501391-cf44-4ea5-8d00-6c7c7d52c687/sunshine-terrace-cropped.webp'],
  ['Sold', '$3,350,000', '2347 Century Hill', 'Century City, CA 90067', 'a981e80c-6d54-4640-adbe-8d53ecbf1ecd/km-p2.jpg'],
  ['Sold · Architectural', '$2,999,000', '10375 Wilshire Blvd #11G & 11J', 'Wilshire Corridor, CA 90024', 'a6d74aed-797a-4165-9c75-8552ae3f662c/km-p3.jpg'],
  ['Sold · Development', '$2,503,900', '1166 Lachman Ln', 'Pacific Palisades, CA 90272', '321c6c7c-0cbf-4187-9d31-4be223072710/km-p4.jpg'],
  ['Sold', '$1,588,000', '2234 Century Hill', 'Century City, CA 90067', 'd8d16ae4-e5c9-48e3-b7c9-ba1ee1ebaf05/km-p5.jpg'],
  ['Sold', '$1,141,300', '10445 Wilshire Blvd #603', 'Wilshire Corridor, CA 90024', 'baccdd31-664a-4fe3-a9a1-12ae74ab3b95/wilshire-603.jpg'],
  ['Sold', '$1,140,000', '1310 Armacost Ave #401', 'West Los Angeles, CA 90025', '8d30e412-016d-4f74-a484-3676ce231b3d/km-p6.jpg'],
  ['Leased', '$22,550/mo', '545 Hanley Ave', 'Brentwood, CA 90049', 'f448aad2-bd5c-499c-a6f4-dbd910aedfe2/km-p7.jpg'],
  ['Leased', '$5,500/mo', '2700 S Neilson Way #435', 'Santa Monica, CA 90405', '98e69ef1-6ffd-4cfa-85d6-27f135cc7d31/km-p8.jpg'],
  ['Leased', '$4,900/mo', '999 N Doheny Dr #904', 'West Hollywood, CA 90069', 'c55edc51-e452-4e67-ae89-3783c12670b8/km-p9.jpg'],
  ['Leased', '$5,500/mo', '555 S Barrington Ave', 'Brentwood, CA 90049', '4b4b5e8b-e8b4-42f3-9a44-049bb1f42f0a/555-barrington.jpg'],
].map(([tag, price, street, city, img]) => ({ tag, price, street, city, img: `${A}/${img}` }))

export const SERVICES = [
  {
    title: 'Selling Your Home',
    body: 'Thoughtful preparation, competitive pricing, compelling presentation, collaborations, targeted marketing, and negotiation shaped around your goals.',
  },
  {
    title: 'Finding Your Next Home',
    body: 'Local neighborhood insight, a focused search, careful property evaluation, and clear guidance through the purchase and negotiation.',
  },
  {
    title: 'Leasing & Relocation',
    body: "Finding a home that fits your timing, priorities, and lifestyle, whether you're moving across town or arriving in Los Angeles.",
  },
  {
    title: 'Trust & Probate Sales',
    body: 'Personal attention and careful coordination for estate and probate sales, with a clear plan at every step.',
  },
  {
    title: 'Land & Development Opportunities',
    body: "Guidance on fire-affected lots, view parcels, and new developments, with attention to the property's potential and the details that shape its value.",
  },
]

export const HOODS = [
  ['Brentwood', 'Canyon privacy and village life.'],
  ['Beverly Hills', 'Architecture, location, and privacy.'],
  ['Pacific Palisades', 'Coastal homes and a community rebuilding.'],
  ['Santa Monica', 'Distinctive homes by the coast.'],
  ['Malibu', 'A personal connection to the coast.'],
  ['Century City', 'Convenience without compromise.'],
]

export const INSIGHTS = [
  ['Real Estate & Market Perspective', 'Coastal Living in Santa Monica'],
  ['Architecture & Design', 'The Rider Residence'],
  ['Life in Los Angeles', 'Los Angeles Looking Ahead'],
  ['Real Estate & Market Perspective', 'RealTrends Recognition'],
]
