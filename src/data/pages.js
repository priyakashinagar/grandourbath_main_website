// Built-in FAQ and legal pages; replaced at start-up by the admin's "Main website: FAQ & legal" block (src/data/remote.js).
// FAQ and legal copy are starter drafts — have the business (and, for legal pages, a lawyer) review them before launch.

export const faqs = [
  {
    group: 'Products & brands',
    items: [
      {
        q: 'Which brands do you carry?',
        a: 'We work with Duravit, Kohler, Roca, Brizo, Delta, Viega, ACO, Grundfos, A. O. Smith, Stiebel Eltron, Oyster, Neotra, Plato and more — across sanitary ware, faucets, drainage, plumbing, surfaces and water purifiers.',
      },
      {
        q: 'Why do products show "Price on request"?',
        a: 'Prices depend on the model, finish and current brand offers. Send an enquiry or message us on WhatsApp and we will share the latest price and availability.',
      },
      {
        q: 'Are all products genuine?',
        a: 'We partner with renowned brands, and products carry the manufacturer’s warranty as per each brand’s terms.',
      },
    ],
  },
  {
    group: 'Showroom visits',
    items: [
      {
        q: 'Where is the showroom?',
        a: 'Shop No. 43, Apollo Market, near Rajbagh Metro Station, Sahibabad, Ghaziabad. Use the map on our Contact page for directions.',
      },
      {
        q: 'Do I need an appointment?',
        a: 'Walk-ins are welcome all 7 days. If you would like a dedicated walkthrough with our design team, book a visit from the Contact page so we can keep time for you.',
      },
    ],
  },
  {
    group: 'Installation & service',
    items: [
      {
        q: 'Do you help with installation?',
        a: 'Yes. Our trained technicians provide installation support so your fittings work perfectly from day one.',
      },
      {
        q: 'What about after-sales service and warranty claims?',
        a: 'We offer after-sales service, replacement parts and help with warranty coordination and claims for the brands we supply.',
      },
      {
        q: 'Do you take up commercial projects?',
        a: 'Yes — we work with homeowners, architects, interior designers and developers on homes, hotels, hospitals and commercial spaces.',
      },
    ],
  },
]

export const legal = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'December 2026',
    sections: [
      {
        h: 'Information we collect',
        p: 'When you send an enquiry, contact us on WhatsApp or call us, we collect the details you share — such as your name, phone number, email address and message.',
      },
      {
        h: 'How we use it',
        p: 'We use your details only to respond to your enquiry, share product information and quotations, arrange showroom visits and provide after-sales service.',
      },
      {
        h: 'Sharing',
        p: 'We do not sell your personal information. We may share necessary details with brand partners or service technicians only to fulfil your order, installation or warranty request.',
      },
      {
        h: 'Cookies & analytics',
        p: 'Our website may use basic analytics to understand how visitors use the site. This data does not identify you personally.',
      },
      {
        h: 'Your choices',
        p: 'You can ask us to update or delete your information at any time by writing to ishantubes@gmail.com.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'December 2026',
    sections: [
      {
        h: 'Product information',
        p: 'We take care to describe products accurately. Images are for illustration; actual finish and colour may vary slightly. Specifications are subject to change by the manufacturer.',
      },
      {
        h: 'Prices & quotations',
        p: 'Prices shown on the website, where available, are indicative. A final price is confirmed in a written quotation and may change with brand price revisions.',
      },
      {
        h: 'Orders & availability',
        p: 'Orders are confirmed once availability is checked and the agreed advance is received. Lead times depend on the brand and model.',
      },
      {
        h: 'Warranty',
        p: 'Products carry the manufacturer’s warranty as per the brand’s terms. We help coordinate warranty claims for products purchased from us.',
      },
      {
        h: 'Contact',
        p: 'For any questions about these terms, contact us at ishantubes@gmail.com or +91 88263 77525.',
      },
    ],
  },
}

// Applies the admin's "Main website: FAQ & legal" block; anything missing keeps the built-in text
export function setPagesContent(p) {
  if (Array.isArray(p?.faqs) && p.faqs.length) faqs.splice(0, faqs.length, ...p.faqs)
  if (p?.legal && typeof p.legal === 'object') Object.assign(legal, p.legal)
}
