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

// A file name inside public/images/<dir>, or a full path / URL (the admin panel's content uses those)
const asset = (dir, f) => (!f ? null : /^(https?:)?\/\/|^\//.test(f) ? f : `/images/${dir}/${f}`)

const build = (list) =>
  list
    .map((c) => {
      const meta = categoryMeta[c.slug] || {}
      return {
        ...c,
        order: c.order ?? meta.order ?? 99,
        image: c.image || meta.image,
        tagline: c.tagline || meta.tagline || '',
        intro: cleanBlocks(c.intro || []),
        brands: (c.brands || []).map((b) => ({
          ...b,
          category: c.slug,
          image: asset('brands', b.image),
          logo: asset('logos', b.logo || extraLogos[b.slug]),
          brochure: b.brochure || brochures[b.slug] || null,
          blocks: cleanBlocks(b.blocks || []),
        })),
      }
    })
    .sort((a, b) => a.order - b.order)

// Built-in categories; replaced at start-up by the admin's "Main website: categories & brands" block (src/data/remote.js)
export const categories = build(raw)

export function setCatalog(list) {
  if (Array.isArray(list) && list.length) categories.splice(0, categories.length, ...build(list))
}

export const getCategory = (slug) => categories.find((c) => c.slug === slug)

export const getBrand = (categorySlug, brandSlug) =>
  getCategory(categorySlug)?.brands.find((b) => b.slug === brandSlug)

export const brandSummary = (brand) => brand.blocks.find((b) => b.t === 'p')?.text ?? ''
