// Site-wide content. These are the built-in values; at start-up they are replaced with what the admin keeps
// in the backend (admin panel > Website Content > "Main website" blocks), see src/data/remote.js.
// Arrays and objects are updated in place, so every import sees the admin's content.

// Public address of this website — used for canonical links, sitemap and structured data (not editable from the admin).
export const SITE_URL = 'https://grandeurbath.com'

// Online store opened by every "Shop Now" button.
export let shopUrl = 'https://eshop.grandeurbath.com'

export const contact = {
  phones: ['+91 88263 77525', '+91 99991 85266'],
  phoneHref: 'tel:+918826377525',
  email: 'ishantubes@gmail.com',
  whatsapp: '918826377525',
  address: 'Shop No. 43, Apollo Market, near Rajbagh Metro Station, Sahibabad, Ghaziabad',
  hours: 'Open all 7 days',
  mapLink: 'https://maps.app.goo.gl/zzRYcGXPZxe37GAz7',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.4376219579167!2d77.347034!3d28.676553!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfbc4d0644885%3A0xca01ff3ca430acb!2sGrandeur%20Bath!5e0!3m2!1sen!2sin!4v1709706151880!5m2!1sen!2sin',
}

export const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/bathgrandeur/' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61558628890481' },
  { label: 'YouTube', href: 'https://www.youtube.com/@Grandeurbath' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/grandeur-bath-4198762bb/' },
]

export const whatsappLink = (text = 'Hi, I am interested in knowing more about Grandeur Bath. Please share the details.') =>
  `https://api.whatsapp.com/send?phone=${contact.whatsapp}&text=${encodeURIComponent(text)}`

// Home page hero photos (images in public/images/hero/)
export const heroSlides = [
  { img: '/images/hero/hero-marble-bath.jpg', alt: 'Freestanding bathtub in a white and gold-veined marble bathroom', pos: '50% 70%' },
  { img: '/images/hero/hero-marble-bathroom.jpg', alt: 'Bright marble bathroom with freestanding tub, wall-hung basin and sanitary ware', pos: '50% 60%' },
  { img: '/images/hero/hero-marble-suite.jpg', alt: 'Oval freestanding bathtub with hand shower in a marble suite', pos: '50% 70%' },
]

export const partners = [
  { name: 'Duravit', logo: '/images/partner/duravit-brand.jpg' },
  { name: 'Kohler', logo: '/images/partner/kohleer-brand.jpg' },
  { name: 'Roca', logo: '/images/partner/roca-brand.jpg' },
  { name: 'Brizo', logo: '/images/partner/brizo-brand.jpg' },
  { name: 'Delta', logo: '/images/partner/delta-brand.jpg' },
  { name: 'Viega', logo: '/images/partner/viega-brand.jpg' },
  { name: 'ACO', logo: '/images/partner/aco-brand.jpg' },
  { name: 'Grundfos', logo: '/images/partner/grundfos-brand.jpg' },
  { name: 'A. O. Smith', logo: '/images/partner/aosmith-brand.jpg' },
  { name: 'Stiebel Eltron', logo: '/images/partner/stiebel-brand.jpg' },
  { name: 'Oyster', logo: '/images/partner/oyster-brand.jpg' },
  { name: 'Neotra', logo: '/images/partner/neotra-brand.jpg' },
  { name: 'Plato', logo: '/images/partner/plato-brand.jpg' },
]

export const testimonials = [
  {
    quote: 'Best luxury bathing experience. Visit the store and explore their amazing products.',
    name: 'Sakshi Yadav',
    role: 'Showroom visitor',
  },
]

export const values = [
  {
    title: 'Total solution under one roof',
    text: 'Sanitary ware, faucets, drainage, plumbing and surfaces — specified, supplied and supported by one team.',
  },
  {
    title: 'A showroom to walk through',
    text: 'See and touch the widest range of models in full room settings at our Sahibabad showroom.',
  },
  {
    title: 'After-sales that stays',
    text: 'Installation support, warranty coordination and service long after the last tile is laid.',
  },
]

export const stats = [
  { value: '2005', label: 'Designing bathrooms since' },
  { value: '13', label: 'International brands' },
  { value: '6', label: 'Product categories' },
  { value: '7', label: 'Days a week, open' },
]

export const gallery = Array.from({ length: 19 }, (_, i) => `/images/gallery/gallery-${String(i + 1).padStart(2, '0')}.jpeg`)

// Which ERP product groups appear under each category on the Products page
export const categoryGroups = {
  'sanitary-ware-wellness': ['sanitaryware', 'bath-tub', 'stone-basins', 'steam-generator', 'shower-seat', 'wc-connector', 'mirror', 'accessories'],
  faucets: ['showering', 'lav-faucets', 'tub-shower', 'kitchen-faucets', 'kitchen-sink'],
  'advance-surfaces': ['marble-slab', 'porcelain-slabs'],
  'drainage-solution': ['fittings-allied'],
  'plumbing-solution': ['stainless-steel-water-tank', 'heat-pump', 'spares', 'hardware'],
  'water-purifier': [],
}

// ERP product ids picked for the home page; empty = the best-selling in-stock products
export const featuredIds = []

const fill = (target, list) => Array.isArray(list) && list.length > 0 && target.splice(0, target.length, ...list)
const replace = (target, obj) => {
  if (!obj || typeof obj !== 'object') return
  Object.keys(target).forEach((k) => delete target[k])
  Object.assign(target, obj)
}

// Applies the admin's content from GET /api/main-site; anything missing keeps the built-in value
export function setSiteContent({ mainSite, mainHome } = {}) {
  if (mainSite) {
    if (mainSite.shopUrl) shopUrl = mainSite.shopUrl.replace(/\/$/, '')
    if (mainSite.contact) Object.assign(contact, mainSite.contact)
    fill(socials, mainSite.socials)
    replace(categoryGroups, mainSite.categoryGroups)
    if (Array.isArray(mainSite.featured)) featuredIds.splice(0, featuredIds.length, ...mainSite.featured)
  }
  if (mainHome) {
    fill(heroSlides, mainHome.hero)
    fill(partners, mainHome.partners)
    fill(testimonials, mainHome.testimonials)
    fill(values, mainHome.values)
    fill(stats, mainHome.stats)
    fill(gallery, mainHome.gallery)
  }
}
