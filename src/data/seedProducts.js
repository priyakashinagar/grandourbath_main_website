// Demo catalogue used until the admin panel is connected to a real backend.
// Names, descriptions and variants are starter content — review and edit them from /admin.

const img = (f) => `/images/products/${f}`

const finishes = { name: 'Finish', options: ['Chrome', 'Matte Black', 'Brushed Gold'] }

const raw = [
  // Sanitary ware & wellness
  {
    name: 'D-Code Wall-Mounted Basin',
    category: 'sanitary-ware-wellness',
    brand: 'Duravit',
    images: [img('D-Code-Wall-Mounted-Basin.png'), img('bacin.png')],
    short: 'Compact wall-hung basin with clean lines and a generous shelf for everyday essentials.',
    description:
      'The D-Code wall-mounted basin brings a crisp, functional form to guest bathrooms and compact spaces. Its wide deck holds soap and toiletries, while the wall-hung installation keeps the floor clear and easy to clean. Pair it with a single-lever mixer and a chrome bottle trap for a complete look.',
    featured: true,
  },
  {
    name: 'Vero Semi-Recessed Wash Basin',
    category: 'sanitary-ware-wellness',
    brand: 'Duravit',
    images: [img('Vero-Semi-recessed-wash-basin.png')],
    short: 'Semi-recessed basin that sits partly into the counter for a slim, architectural profile.',
    description:
      'Vero is defined by precise geometry and thin, straight edges. The semi-recessed design projects beyond the counter, saving vanity depth while keeping a full-size bowl — ideal for narrow bathrooms.',
  },
  {
    name: 'D-Code Urinal',
    category: 'sanitary-ware-wellness',
    brand: 'Duravit',
    images: [img('D-Code-Urinal.png')],
    short: 'Hygienic wall-mounted urinal for homes, offices and commercial washrooms.',
    description:
      'A practical, durable urinal with a smooth glazed surface that is easy to maintain. Suitable for residential powder rooms as well as high-traffic commercial projects.',
    status: 'in-stock',
  },
  {
    name: 'Counter-Top Basin',
    category: 'sanitary-ware-wellness',
    images: [img('Counter-top-basins.png'), img('Counter-top-basins-01.png'), img('bacin-01.png')],
    short: 'Sculpted vessel basin that turns the vanity into a statement.',
    description:
      'Counter-top basins sit on the vanity surface and become the focal point of the room. Choose from round, oval and soft-square forms in gloss or matte finishes, and pair with a tall or wall-mounted mixer.',
    variants: [{ name: 'Shape', options: ['Round', 'Oval', 'Square'] }],
    featured: true,
  },
  {
    name: 'Under-Counter Basin',
    category: 'sanitary-ware-wellness',
    images: [img('Under-counter-basins.png')],
    short: 'Seamless under-mount basin for a clean, easy-to-wipe countertop.',
    description:
      'Mounted beneath a stone or quartz counter, the under-counter basin gives an uninterrupted surface that is simple to keep spotless — a favourite for master bathrooms and twin vanities.',
  },
  {
    name: 'Ceramic Wash Bowl',
    category: 'sanitary-ware-wellness',
    images: [img('Wash-bowls-01.png'), img('Wash-bowls.png')],
    short: 'Elegant oval wash bowl with a soft, tapered silhouette.',
    description:
      'A classic vessel bowl in high-gloss ceramic. Its gently sloping walls and generous rim suit both contemporary and warm, wood-toned vanities.',
    featured: true,
  },
  {
    name: 'Classic Wash Basin',
    category: 'sanitary-ware-wellness',
    images: [img('wash-basin.png'), img('sanitary.png')],
    short: 'Timeless wash basin for everyday family bathrooms.',
    description:
      'A dependable, easy-to-clean basin in vitreous china. Works with pillar taps or a single-lever mixer and fits most standard vanities and pedestals.',
  },
  {
    name: 'Freestanding Bathtub',
    category: 'sanitary-ware-wellness',
    images: [img('bath.png'), '/images/product/bath.jpg'],
    short: 'Freestanding soaking tub — the centrepiece of a slow-morning bathroom.',
    description:
      'A deep, ergonomic freestanding bathtub with smooth, seamless walls. Place it by a window or in the centre of the room and complete it with a floor-mount tub filler.',
    featured: true,
  },
  {
    name: 'Bathroom Vanity Furniture',
    category: 'sanitary-ware-wellness',
    images: [img('furniture.png')],
    short: 'Wall-hung vanity units with soft-close storage.',
    description:
      'Bathroom furniture that combines storage with style. Available in wood-grain, matte lacquer and fluted fronts, sized for single or double basins.',
    variants: [{ name: 'Finish', options: ['Oak', 'Walnut', 'Matte White', 'Graphite'] }],
  },
  {
    name: 'Bathroom Accessories Set',
    category: 'sanitary-ware-wellness',
    images: [img('asseseire.png')],
    short: 'Towel rails, holders and hooks finished to match your fittings.',
    description:
      'Complete the room with coordinated accessories — towel rails, robe hooks, tumbler and soap holders and paper holders — in finishes that match your taps and showers.',
    variants: [finishes],
  },

  // Faucets & showers
  {
    name: 'Hand Shower',
    category: 'faucets',
    images: [img('HANDSHOWERS-01.png'), img('HANDSHOWERS.png'), img('showers.png')],
    short: 'Multi-function hand shower with an easy-grip handle and wall bracket.',
    description:
      'A versatile hand shower with multiple spray settings, from a soft rain to a focused massage. Comes with a flexible hose and a wall bracket, and works with most shower mixers.',
    variants: [finishes],
    featured: true,
  },
  {
    name: 'Pendant Showerhead',
    category: 'faucets',
    images: [img('PENDANT-SHOWERHEADS-01.png'), img('showers-01.png')],
    short: 'Ceiling-hung rain showerhead for a full, enveloping flow.',
    description:
      'Mounted from the ceiling, the pendant showerhead delivers wide, even coverage for a spa-like rain shower. Easy-clean nozzles prevent limescale build-up.',
    variants: [finishes],
  },
  {
    name: 'Body Sprays',
    category: 'faucets',
    images: [img('BODY-SPRAYS-01.png')],
    short: 'Wall-mounted body jets to build a complete shower system.',
    description:
      'Add body sprays to a thermostatic shower for a hydrotherapy experience. Adjustable jets direct the flow exactly where you want it.',
    variants: [finishes],
  },
  {
    name: 'Tub Spout with Diverter',
    category: 'faucets',
    images: [img('Tub-Spouts-with-Diverter.png')],
    short: 'Wall-mounted bath spout with built-in diverter to the shower.',
    description:
      'Fill the bath and switch to the shower with a simple lift of the diverter. A neat solution for bathtub-shower combinations.',
    variants: [finishes],
  },
  {
    name: 'Floor-Mount Tub Filler',
    category: 'faucets',
    images: [img('Floor-Mount-Tub-Filler.png')],
    short: 'Freestanding bath filler with hand shower.',
    description:
      'A sculptural floor-standing tub filler designed for freestanding baths, with an integrated hand shower for rinsing.',
    variants: [finishes],
    featured: true,
  },
  {
    name: 'Deck-Mount Kitchen Faucet',
    category: 'faucets',
    images: [img('DECK-MOUNT-KITCHEN-FAUCETS.png'), img('Faucets.png')],
    short: 'High-arc kitchen mixer with smooth swivel spout.',
    description:
      'A tall, high-arc kitchen faucet with a swivel spout that reaches every corner of the sink. Single-lever control for flow and temperature.',
    variants: [finishes],
  },
  {
    name: 'Wall-Mount Kitchen Faucet',
    category: 'faucets',
    images: [img('WALL-MOUNT-KITCHEN-FAUCETS.png'), img('WALL-MOUNT-KITCHEN-FAUCETS-01.png')],
    short: 'Wall-mounted kitchen tap that frees up counter space.',
    description:
      'Installed on the wall above the sink, this faucet keeps the counter clear and easy to clean, with a long reach spout for large sinks.',
    variants: [finishes],
  },
  {
    name: 'Pillar Basin Taps',
    category: 'faucets',
    images: [img('taps.png')],
    short: 'Traditional cross-head pillar taps in polished chrome.',
    description:
      'Classic hot and cold pillar taps with cross-head handles — a heritage look for period-style basins and vanities.',
    status: 'in-stock',
  },

  // Drainage
  {
    name: 'Grid Floor Drain',
    category: 'drainage-solution',
    images: [img('grid.png'), img('grid-drains-thumb.png')],
    short: 'Linear grid drain for showers, balconies and wet areas.',
    description:
      'A sturdy grid drain that carries water away quickly and evenly. Suitable for walk-in showers, terraces and utility areas.',
  },
  {
    name: 'Manhole Cover',
    category: 'drainage-solution',
    images: [img('manhole-cover.png')],
    short: 'Load-bearing manhole cover for driveways and outdoor areas.',
    description:
      'Durable, corrosion-resistant manhole covers available in multiple load classes for residential and commercial sites.',
  },

  // Plumbing
  {
    name: 'PVC Pipes & Fittings',
    category: 'plumbing-solution',
    images: [img('pvc-pipe.png')],
    short: 'Leak-proof pipes and fittings for water supply and drainage.',
    description:
      'Reliable pipes and fittings for hot and cold water supply and drainage lines, in a full range of diameters.',
    status: 'in-stock',
  },
  {
    name: 'Stainless Steel Water Tank',
    category: 'plumbing-solution',
    images: [img('ss-water-tank.png')],
    short: 'Hygienic SS water storage tank that will not rust or grow algae.',
    description:
      'Food-grade stainless steel tanks keep stored water clean and safe for years, with no algae growth and minimal maintenance.',
    variants: [{ name: 'Capacity', options: ['500 L', '1000 L', '1500 L', '2000 L'] }],
  },
  {
    name: 'Pressure Booster Pump',
    category: 'plumbing-solution',
    images: [img('presssur.png'), img('water-pump.png'), img('water-moter.png')],
    short: 'Pressure pump for strong, steady flow at every outlet.',
    description:
      'Boost water pressure for rain showers and upper floors. Quiet, compact and automatic — it switches on only when a tap opens.',
  },
  {
    name: 'Water Heater',
    category: 'plumbing-solution',
    images: [img('geyser.png')],
    short: 'Energy-efficient storage water heater for bathrooms and kitchens.',
    description:
      'A wall-mounted storage water heater with fast heating and good insulation to keep water hot for longer.',
    variants: [{ name: 'Capacity', options: ['15 L', '25 L', '35 L'] }],
    status: 'out-of-stock',
  },
  {
    name: 'Heat Pump',
    category: 'plumbing-solution',
    images: [img('heat-pump.png')],
    short: 'Heat pump water heating for large homes and hotels.',
    description:
      'Heat pumps draw warmth from the air to heat water using a fraction of the energy of conventional heaters — ideal for villas, hotels and hostels.',
  },

  // Surfaces
  {
    name: 'HPL Sheets',
    category: 'advance-surfaces',
    images: [img('hpl-sheet.png')],
    short: 'High-pressure laminate sheets for wet-area cladding and partitions.',
    description:
      'Water-resistant, scratch-resistant HPL sheets for washroom cubicles, wall cladding and furniture, in a wide palette of colours and woods.',
  },
  {
    name: 'PVC Doors',
    category: 'advance-surfaces',
    images: [img('pvc-doors.png')],
    short: 'Waterproof PVC bathroom doors that never warp or rot.',
    description:
      'Moisture-proof PVC doors ideal for bathrooms and utility rooms — termite-proof, low maintenance and available in several designs.',
  },

  // Water purifier
  {
    name: 'RO Water Purifier',
    category: 'water-purifier',
    brand: 'iLiv',
    images: ['/images/brands/iliv-ro-water-system-main-img.jpg'],
    short: 'Multi-stage RO purification for clean, great-tasting drinking water.',
    description:
      'A multi-stage RO system that removes impurities while keeping water fresh and pleasant to drink, with a compact design for modern kitchens.',
  },
]

const prefix = {
  'sanitary-ware-wellness': 'SW',
  faucets: 'FA',
  'drainage-solution': 'DR',
  'plumbing-solution': 'PL',
  'advance-surfaces': 'AS',
  'water-purifier': 'WP',
}

export const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const day = 86400000
const base = Date.UTC(2026, 11, 1)

export const seedProducts = raw.map((p, i) => ({
  id: `p${i + 1}`,
  slug: slugify(p.name),
  name: p.name,
  category: p.category,
  brand: p.brand || '',
  sku: `GB-${prefix[p.category]}-${String(i + 1).padStart(3, '0')}`,
  shortDescription: p.short,
  description: p.description,
  images: p.images,
  price: null,
  discountPrice: null,
  status: p.status || 'enquiry',
  visibility: 'active',
  featured: !!p.featured,
  variants: p.variants || [],
  createdAt: new Date(base - i * day).toISOString(),
}))
