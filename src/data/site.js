// Public address of this website — used for canonical links, sitemap and structured data.
export const SITE_URL = 'https://grandeurbath.com'

// Online store opened by every "Shop Now" button.
export const shopUrl = 'https://eshop.grandeurbath.com'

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

export const partners = [
  { name: 'Duravit', logo: 'duravit-brand.jpg' },
  { name: 'Kohler', logo: 'kohleer-brand.jpg' },
  { name: 'Roca', logo: 'roca-brand.jpg' },
  { name: 'Brizo', logo: 'brizo-brand.jpg' },
  { name: 'Delta', logo: 'delta-brand.jpg' },
  { name: 'Viega', logo: 'viega-brand.jpg' },
  { name: 'ACO', logo: 'aco-brand.jpg' },
  { name: 'Grundfos', logo: 'grundfos-brand.jpg' },
  { name: 'A. O. Smith', logo: 'aosmith-brand.jpg' },
  { name: 'Stiebel Eltron', logo: 'stiebel-brand.jpg' },
  { name: 'Oyster', logo: 'oyster-brand.jpg' },
  { name: 'Neotra', logo: 'neotra-brand.jpg' },
  { name: 'Plato', logo: 'plato-brand.jpg' },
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
