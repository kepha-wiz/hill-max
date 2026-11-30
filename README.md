# Hill Max Empire Ltd — Corporate Website

> **HILL MAX EMPIRE LTD — BUILDING TO THE TOP.**

A premium, fully static corporate website for Hill Max Empire Ltd, a diversified Ugandan enterprise. Built with **pure HTML5, CSS3 and vanilla JavaScript** — no frameworks, no build step, no backend, no database.

Open `index.html` in any modern browser, or deploy the folder to any static host (Netlify, Vercel static, GitHub Pages, Cloudflare Pages, an S3 bucket, or a plain web server).

---

## Quick start

1. No installation required.
2. Double-click `index.html`, or serve the folder:
   ```bash
   # from inside the hill-max-empire/ folder
   python3 -m http.server 8080
   # then open http://localhost:8080
   ```
3. The site works offline once loaded, except for Google Fonts and the hosted
   photographs (see "Images" below).

---

## Project structure

```
hill-max-empire/
├── index.html              # Homepage
├── about.html              # About / vision / mission / values
├── services.html           # Services overview (7 disciplines)
├── projects.html           # Portfolio + filtering + lightbox
├── contact.html            # Contact form + offices + FAQ
├── privacy.html            # Privacy Policy
├── terms.html              # Terms & Conditions
├── robots.txt              # SEO
├── sitemap.xml             # SEO
├── README.md               # This file
│
├── services/               # 7 individual service detail pages
│   ├── money-lending.html
│   ├── banking-agency.html
│   ├── mobile-money.html
│   ├── construction.html
│   ├── compound-paving.html
│   ├── interior-design.html
│   └── general-trading.html
│
└── assets/
    ├── css/
    │   ├── style.css        # Design system + components
    │   ├── responsive.css   # Mobile / tablet / desktop layouts
    │   └── animations.css   # Scroll reveals, hero, reduced-motion
    ├── js/
    │   ├── config.js        # ⭐ Central company config (phones, offices, services, portfolio…)
    │   ├── images.js        # Verified image URL manifest
    │   ├── main.js          # Dynamic injection, back-to-top, scroll progress
    │   ├── navigation.js    # Sticky nav, mobile menu, active states
    │   ├── animations.js    # IntersectionObserver reveals, counters, parallax
    │   ├── gallery.js       # Portfolio filtering + accessible lightbox
    │   └── interactions.js  # FAQ accordion, form validation + fallback
    ├── icons/
    │   └── favicon.svg
    ├── logo/
    │   ├── logo.svg          # Full logo
    │   ├── logo-mark.svg     # Mark only
    │   ├── logo-footer.svg   # Light variant
    │   └── logo-compact.svg  # Mobile variant
    └── (images load from external CDN URLs listed in assets/js/images.js)
```

---

## Editing content

Almost everything that changes often lives in **`assets/js/config.js`**. Edit there and every page updates automatically.

### Company details, phones, offices, social

```js
window.HME_CONFIG = {
  company: { name, slogan, description, … },
  phones: [ { display, tel, wa }, … ],
  whatsapp: "256779121183",
  email: "info@hillmaxempire.com",          // placeholder — confirm & replace
  offices: [ { tag, title, address, mapQuery }, … ],
  formEndpoint: "",                          // see "Forms" below
  social: { facebook, instagram, linkedin, x },  // empty = hidden
  services: [ … ],                           // drives footer + services data
  portfolio: [ … ],                          // drives the projects gallery
};
```

- **Telephone numbers** are in `phones[]`. Each has a `display` form and an
  international `tel:`/WhatsApp form. Add or change numbers here.
- **WhatsApp** uses the single `whatsapp` number. Only enable it for a number
  confirmed to support WhatsApp.
- **Social links** — only set a URL when the account is verified and live.
  Empty strings hide the link automatically.
- **Email** is currently a placeholder (`info@hillmaxempire.com`). Replace it
  with the confirmed address before publishing.

### Service lines & portfolio

The `services[]` array powers the footer services list (and is the source of
truth for the seven disciplines). The `portfolio[]` array powers the
projects page gallery — each entry references an image by `imgKey` and `idx`
into the `HME_IMAGES` manifest in `assets/js/images.js`.

To add a real project photo later: add its URL to `assets/js/images.js` under
a key, then reference that key/idx from a `portfolio[]` entry.

---

## Forms (no backend)

This is a static website, so **form submissions are not stored in a database**.
Two modes are supported, controlled by `formEndpoint` in `config.js`:

1. **External form service (recommended for production).** Set
   `formEndpoint` to a real endpoint from a service such as
   [Formspree](https://formspree.io), [Basin](https://usebasin.com) or
   [Getform](https://getform.io). The site will `POST` the form there and show
   a success message on a valid response.
   > ⚠️ Do not announce the form as working until you have configured **and
   > tested** the endpoint.

2. **Fallback (default).** With `formEndpoint` empty, submitting a form
   validates the fields, then presents a pre-filled **WhatsApp** message and a
   **mailto** link for the user to send. The enquiry is only transmitted when
   the user actively sends it.

Client-side validation (required fields, email format, phone length) runs in
both modes. The financing inquiry form on the money-lending page clearly
states that an inquiry does **not** guarantee loan approval.

---

## Images

All photography is loaded from verified, reachable OSS URLs listed in
`assets/js/images.js` (generated from an image search). Categories include
`hero`, `construction`, `interior`, `paving`, `finance`, `mobilemoney`,
`trading`, `business`, `archdetail`, `kampala`.

**Important:** project/gallery imagery is **illustrative design inspiration**
and is labelled as such on the site. It does **not** represent completed
company work. Replace those URLs with real project photography when it becomes
available, and remove the illustrative notices where appropriate.

---

## Design system

- **Fonts:** Manrope (body) + DM Serif Display (editorial headings), via Google Fonts.
- **Palette:** Midnight navy `#101D2D`, deep charcoal `#202832`, champagne gold
  `#C69B52`, warm ivory `#F7F5F0`, pure white, muted grey `#738091`, light border `#E5E5E1`.
- **Layout:** asymmetric editorial splits, numbered service rows, alternating
  image/text, restrained gold accents, dark/light section balance.
- **Motion:** scroll-reveal via IntersectionObserver, hero entrance, image
  clip-reveals, light parallax (desktop only). All motion respects
  `prefers-reduced-motion`.

---

## Accessibility

- Semantic HTML5, descriptive alt text, labelled form fields.
- Keyboard navigation throughout; visible focus indicators.
- Mobile menu and lightbox are keyboard-accessible (Escape to close, arrows to
  navigate the lightbox).
- Skip-to-content link on every page.
- Colour contrast tuned for readability.

---

## Browser support

Modern evergreen browsers (Chrome, Edge, Firefox, Safari). The site is
responsive from 320px up to wide desktops. No polyfills are required.

---

## Regenerating the service & legal pages

The seven service detail pages and the two legal pages are generated by
scripts (so they stay consistent). After editing the templates, re-run:

```bash
python3 scripts/gen_service_pages.py
python3 scripts/gen_legal_pages.py
```

The homepage, about, services overview, projects, and contact pages are
hand-authored HTML.

---

## Business accuracy

The site intentionally does **not** invent: company registration details,
licensing information, bank partnerships, awards, completed projects,
testimonials, financial performance figures, staff names, or social media
accounts. Only the supplied company information is used (offices, phone
numbers, slogan, service lines). Replace placeholders — marked clearly in the
text and in `config.js` — with confirmed details before publishing.

---

© Hill Max Empire Ltd. All rights reserved. **Building to the Top.**
