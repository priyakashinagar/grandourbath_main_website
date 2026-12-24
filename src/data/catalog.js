import raw from './products.json'

const categoryMeta = {
  'sanitary-ware-wellness': {
    order: 1,
    image: '/images/category-img/sanitary-ware-and-wellness-category.jpg',
    tagline: 'Basins, toilets and bathtubs for rooms that feel like a retreat.',
  },
  faucets: {
    order: 2,
    image: '/images/category-img/faucet-cateogry.jpg',
    tagline: 'Mixers, showers and spouts in finishes from chrome to brushed brass.',
  },
  'advance-surfaces': {
    order: 3,
    image: '/images/category-img/advance-surfaces-category.jpg',
    tagline: 'Quartz, marble and spa surfaces with a quiet, lasting finish.',
  },
  'drainage-solution': {
    order: 4,
    image: '/images/category-img/drainage-solution-category.jpg',
    tagline: 'Linear channels and drains that disappear into the floor.',
  },
  'plumbing-solution': {
    order: 5,
    image: '/images/category-img/plumbing-solutions-category.jpg',
    tagline: 'Pipes, fittings and tanks engineered for leak-free decades.',
  },
  'water-purifier': {
    order: 6,
    image: '/images/category-img/water-purifier.jpg',
    tagline: 'RO systems for clean, mineral-balanced water at home.',
  },
}

const brochures = {
  'axilo-bathware-and-basin': '/pdf/sanitary-ware/axilo-wash-wash-basin-2025.pdf',
  'duravit-toilets-and-accessories': '/pdf/sanitary-ware/duravit-latest-launch-balcoon-brochure-2025.pdf',
  'kohler-smart-bath-and-kitchen': '/pdf/sanitary-ware/kohler-general-catalogue-2024.pdf',
  'involgia-curated-bath-basin': '/pdf/sanitary-ware/new-launches-in-involgia-2024.pdf',
}

// Logos the old site did not link on its category pages
const extraLogos = {
  'paradigm-quartz-and-marble': 'paradigm-quartz-logo.png',
}

const cleanBlocks = (blocks) => blocks.filter((b) => !/^download brochure$/i.test(b.text))

/** Groups flat h2/p/li blocks into sections: { heading, paragraphs, points } */
export function toSections(blocks) {
  const sections = []
  let current = null
  for (const b of blocks) {
    if (b.t === 'h2' || !current) {
      current = { heading: b.t === 'h2' ? b.text : '', paragraphs: [], points: [] }
      sections.push(current)
      if (b.t === 'h2') continue
    }
    if (b.t === 'p') current.paragraphs.push(b.text)
    else current.points.push(b.text)
  }
  return sections
}

export const categories = raw
  .map((c) => ({
    ...c,
    ...categoryMeta[c.slug],
    intro: cleanBlocks(c.intro),
    brands: c.brands.map((b) => ({
      ...b,
      category: c.slug,
      image: b.image ? `/images/brands/${b.image}` : null,
      logo: b.logo || extraLogos[b.slug] ? `/images/logos/${b.logo || extraLogos[b.slug]}` : null,
      brochure: brochures[b.slug] || null,
      blocks: cleanBlocks(b.blocks),
    })),
  }))
  .sort((a, b) => a.order - b.order)

export const getCategory = (slug) => categories.find((c) => c.slug === slug)

export const getBrand = (categorySlug, brandSlug) =>
  getCategory(categorySlug)?.brands.find((b) => b.slug === brandSlug)

export const brandSummary = (brand) => brand.blocks.find((b) => b.t === 'p')?.text ?? ''
