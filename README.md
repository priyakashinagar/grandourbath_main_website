# Grandeur Bath — website

React + Vite + Tailwind CSS business website for Grandeur Bath, Sahibabad, Ghaziabad.

## Run

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build in dist/ (also regenerates sitemap.xml and robots.txt)
```

Upload the `dist/` folder to any static host. SPA rewrites are included for Netlify (`public/_redirects`) and Vercel (`vercel.json`).

## Where to edit

| What | File |
| --- | --- |
| Phone, email, address, WhatsApp, social links, website URL, Shop Now link | `src/data/site.js` |
| Products (name, images, description, price, stock, variants, featured) | `src/data/seedProducts.js` |
| Brand pages content | `src/data/products.json` + `src/data/catalog.js` |
| FAQ, Privacy Policy, Terms | `src/data/pages.js` |
| Hero photos | `src/components/HeroSlider.jsx` (`allSlides`), images in `public/images/hero/` |
| Hero "Watch Video" | put a file at `public/videos/hero.mp4` |

Enquiries from the contact and product forms are kept in the visitor's browser for now (`src/store/StoreContext.jsx`) — connect this to a backend / admin panel to receive them.
