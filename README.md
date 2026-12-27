# Grandeur Bath — website

React + Vite + Tailwind CSS business website for Grandeur Bath, Sahibabad, Ghaziabad.

## Run

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build in dist/ (also regenerates sitemap.xml and robots.txt)
```

Upload the `dist/` folder to any static host. SPA rewrites are included for Netlify (`public/_redirects`) and Vercel (`vercel.json`).

## Data and backend

The site uses the same backend and admin panel as the online store (`https://eshop.grandeurbath.com/api`).
Set `VITE_API_URL` to use another backend (for example `http://localhost:5000` while developing).

| What | Where it is edited | Read from |
| --- | --- | --- |
| Phone, email, address, WhatsApp, hours, map, social links, Shop Now link | Admin → Website Content → **Main website: contact** | `GET /api/main-site` |
| Hero photos, partner logos, testimonials, values, stats, gallery | Admin → Website Content → **Main website: home** | `GET /api/main-site` |
| FAQ, Privacy Policy, Terms | Admin → Website Content → **Main website: FAQ & legal** | `GET /api/main-site` |
| Category and brand pages | Admin → Website Content → **Main website: categories & brands** | `GET /api/main-site` |
| Products (name, photos, price, stock) | Company ERP, synced by the backend (same as the online store) | `GET /api/products` |
| Which ERP groups show under each category, home page products | **Main website: contact** → `categoryGroups`, `featured` | `GET /api/main-site` |
| Enquiries from the contact and product forms | Admin → Enquiries (tagged "Main website") | `POST /api/enquiries` |

Data is loaded once before the first render (`src/data/remote.js`). If the backend cannot be reached, the
content built into the site is shown instead (`src/data/site.js`, `pages.js`, `catalog.js`, `seedProducts.js`),
so the site never goes blank. Products without a photo are only listed on the online store.

The sitemap (`npm run build`) lists the ERP product pages, fetched from the backend at build time.

| Not in the admin panel | File |
| --- | --- |
| Website address used for canonical links and the sitemap | `SITE_URL` in `src/data/site.js` |
| Page text on About, Home sections | the page files in `src/pages/` |
| Hero "Watch Video" | put a file at `public/videos/hero.mp4` |
