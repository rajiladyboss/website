# MDS Brand Facts

The single source of truth for client facts and design decisions. Tasks 2 and 3 (page content, SEO) use this file. Never invent numbers, testimonials, client names or awards.

## Business

| Item | Value |
|---|---|
| Business name | Manidhi Digital Solutions (short: MDS) |
| Tagline | Clarity → Drives → Strategy (in titles and plain text: "Clarity Drives Strategy") |
| Founder | Rajeswari Kumaravel (Raji), Founder & Digital Marketing Strategist |
| Founded | October 2023 |
| Service area | Based in Gummidipoondi; serving Chennai, Tiruvallur, Red Hills, Tamil Nadu and clients across India remotely |

**Short description** (used in the side menu and footer):

> Manidhi Digital Solutions helps businesses build a stronger online presence, generate quality enquiries and improve sales follow-up. Our services include social media marketing, Meta Ads, lead generation, websites, SEO, video marketing and marketing automation.

## Contact

| Item | Value |
|---|---|
| Phone & WhatsApp | +91 90801 98927 |
| Phone link | `tel:+919080198927` |
| WhatsApp link | `https://wa.me/919080198927` |
| WhatsApp float link (pre-filled) | `https://wa.me/919080198927?text=Hi%20Manidhi%20Digital%20Solutions%2C%20I%27d%20like%20to%20discuss%20growing%20my%20business.` |
| Email | manidhidigitalsolutions@gmail.com |
| Address | No. 55, Gurukiruba Nagar, Rettambedu Road, Gummidipoondi – 601201, Tamil Nadu, India |
| Coordinates | 13.4059976, 80.1283836 |
| Hours | Monday – Saturday, 10:00 AM – 5:30 PM; Sunday closed |
| Hours (short form used in the UI) | Mon – Sat: 10:00 AM – 5:30 PM, Sunday closed |

**Google Maps link:**
`https://www.google.com/maps/place/Manidhi+Digital+Solution/@13.4059976,80.0562858,13z/data=!4m10!1m2!2m1!1smanidhi+digital+solutions!3m6!1s0xcbdca6077a2f7cf:0xadbc0d70bf7522f1!8m2!3d13.4059976!4d80.1283836!15sChltYW5pZGhpIGRpZ2l0YWwgc29sdXRpb25zWhsiGW1hbmlkaGkgZGlnaXRhbCBzb2x1dGlvbnOSARBtYXJrZXRpbmdfYWdlbmN54AEA!16s%2Fg%2F11wqdky4b_`

**Map embed src:** `https://maps.google.com/maps?q=13.4059976,80.1283836&z=15&hl=en&output=embed`

## Social

| Network | URL |
|---|---|
| Instagram | https://www.instagram.com/manidhidigitalsolution/ |
| Facebook | https://www.facebook.com/profile.php?id=61559370712322 |
| LinkedIn | https://www.linkedin.com/in/manidhidigitalmarketingagency |
| YouTube | https://www.youtube.com/@manidhidigitalsolutions |

All social links open with `target="_blank" rel="noopener"` and have an `aria-label`.

## Colors

The client-approved palette is exactly 4 colors. Tokens live in `css/mds-custom.css`.

| Token | Hex | Role |
|---|---|---|
| `--mds-plum` | `#200F23` | Darkest color: footer, dark sections, dark buttons (`ks-btn-black`), headings on light backgrounds, preloader, overlays |
| `--mds-violet` | `#3A0057` | Primary brand color: links, icons on light backgrounds, "// subtitle" marks, active/hover nav, checkmarks, primary gradient, focus rings |
| `--mds-gold` | `#F9D402` | Highlight accent, used sparingly: main CTA buttons ("Book a Consultation") with plum text, star ratings, counters and icons on dark backgrounds, small badges, hover underlines |
| `--mds-white` | `#FFFFFF` | Page backgrounds, text on plum/violet |

**Contrast rule:** never put gold text on a white or light background. Gold is either a background (with `#200F23` text) or text/icons on plum/violet. White on violet/plum is fine.

**Allowed derived tints** (tints of the palette, not new colors):

| Token | Hex | Use |
|---|---|---|
| `--mds-tint-bg` | `#F7F2F9` | Light section background |
| `--mds-border` | `#E7DDEC` | Borders |
| `--mds-body-text` | `#4D4354` | Body text on light backgrounds (replaces the template's `#9090a7`) |
| `--mds-muted-on-dark` | `#CFC6D3` | Muted text on plum/violet |

**Only exception:** the floating WhatsApp button uses WhatsApp green `#25D366`, because it's the platform's recognizable color.

**Template variable mapping** (`css/mds-custom.css` `:root`):
- `--theme-color1`, `--theme-color3`, `--theme-color5` → `#3A0057`
- `--theme-color-yellow`, `--theme-color4` → `#F9D402`, so the template's `yellow-bg` buttons are gold
- `--review-color` → `#F9D402`
- `--theme-color-dark` … `-dark4` → `#200F23`
- `--gradient-1/2/3` → `linear-gradient(135deg, #3A0057 0%, #200F23 100%)`
- `--text-color` … `--text-color4` → `#4D4354`. Dark sections (`.page-title`, `.ks-service-area`, `.ks-choose-2-area`, `.ks-contact-area.black-bg`, `.ks-cta-area`, etc.) reset these to `#CFC6D3`. **When you add a new dark section, add it to that list in `mds-custom.css`.**

**Button classes:**

| Class | Look | Hover |
|---|---|---|
| `ks-btn-black` | Plum background, white text | Violet |
| `ks-btn-black blue-bg` | Violet background, white text | Plum |
| `ks-btn-black yellow-bg` | Gold background, plum text (main CTA) | Violet background, white text |

**Logo:** `images/logo/mds-logo.png` is pink and is the client's logo. Don't recolor it; place it only on white or plum backgrounds.

## Fonts

- Headings, buttons, nav: **Poppins** 400/500/600/700 (`--heading-font-family`)
- Body text: **Inter** 400/500/600 (`--body-font-family`)
- Loaded by one Google Fonts `<link>` (with preconnect) in every page `<head>`. The old `@import` of Syne, Plus Jakarta Sans, Manrope and Outfit was removed from `css/style.css`.

## CSS and JS rules

- `css/style.css` is the source of truth. **Don't recompile the SCSS**: `scss/` is out of date and would undo the brand edits.
- Put all new styles in `css/mds-custom.css`, which loads after `style.css` on every page.
- Forms: give a form `class="mds-form"` and named fields, and load `js/mds-forms.js`. It submits to Web3Forms. Paste the access key into `WEB3FORMS_ACCESS_KEY` at the top of `js/mds-forms.js`.

## Navigation (same on every page)

- **Home** → `index.html`
- **About** ▾ (`page-about.html`): About Us, FAQ (`page-faq.html`), Careers (`page-careers.html`)
- **Services** ▾ (`page-services.html`):
  - All Services
  - Build Your Brand (`service-build-your-brand.html`)
  - Generate Quality Leads (`service-generate-quality-leads.html`)
  - Build Your Digital Presence (`service-digital-presence.html`)
  - Scale Your Business (`service-scale-your-business.html`)
  - Meta Ads (`service-meta-ads.html`)
  - Lead Generation (`service-lead-generation.html`)
  - Websites & Landing Pages (`service-website-landing-pages.html`)
  - SEO & Local SEO (`service-seo.html`)
- **Industries** → `page-industries.html`
- **Blog** → `blog.html`
- **Contact** → `page-contact.html`
- **Header button:** "Book a Consultation" → `page-quote.html`
- **Footer bottom bar:** Privacy Policy (`page-privacy-policy.html`), Terms & Conditions (`page-terms.html`)

All linked pages exist (since task 3).

## Header and footer partials

To change the header/footer, edit the partials, then copy to every page.

- `partials/header.html`: header, mobile menu and sticky header. It contains notes on the index.html vs inner-page class differences and the `current` class.
- `partials/footer.html`: footer and the floating WhatsApp button.
- The header and footer were generated by a script, so every page has identical markup. Exceptions: the `current` class on the active menu item, index.html's `header-style-one`, and `page-404.html`'s `mds-header-on-light` (its header sits on white instead of the dark page-title banner).

## Forms (site-wide rules)

- Every form: `class="mds-form"` + `js/mds-forms.js`. Every field has a `name` and a `<label>` (`class="visually-hidden"` is fine). Required fields use `required`.
- `js/mds-forms.js` removes the template's nice-select widget from form `<select>`s so required-field validation works.
- Consent checkbox wording: "I agree to be contacted by Manidhi Digital Solutions about my enquiry and accept the Privacy Policy" (links to `page-privacy-policy.html`).
- **Service select list**, in this order: Social Media Marketing; Personal Branding; Content & Creative Design; Video Marketing (Shoot & Editing); Meta Ads (Facebook & Instagram); Google Ads; Lead Generation; Retargeting; Website Design & Development; Landing Page; SEO & Local SEO; Google Business Profile; Marketing Automation; Sales Funnel; Business Consulting; Digital Transformation; Not sure – I need advice.

## Approved stats (use exactly these)

70+ Clients Served · 12+ Industries Served · ₹10L+ Meta Ad Spend Managed · 3+ Years of Growth (since 2023)

## Content pages built in task 2

- `index.html`
- `page-about.html`
- `page-services.html`
- `page-industries.html`
- Phase pages: `service-build-your-brand.html`, `service-generate-quality-leads.html`, `service-digital-presence.html`, `service-scale-your-business.html`
- Core pages: `service-meta-ads.html`, `service-lead-generation.html`, `service-website-landing-pages.html`, `service-seo.html`

The template's `page-service-details.html` was deleted. Image slots still waiting for client photos are listed in `IMAGE_CHECKLIST.md`.

## Pages built in task 3

- **Public:**
  - `page-contact.html`
  - `page-quote.html` (replaces `page-pricing.html`)
  - `page-faq.html`
  - `page-careers.html`
  - `blog.html` and 3 `blog-*.html` articles
  - `page-privacy-policy.html`
  - `page-terms.html`
  - `page-404.html`
- **Hidden** (noindex; not in nav, footer or sitemap):
  - `page-team.html`
  - `case-studies.html`
  - `case-study-new-mani-textiles.html`
  - `case-study-sia-sports-flooring.html`

## SEO rules

- **Domain placeholder:** `https://www.YOURDOMAIN.com` is used in canonical tags, Open Graph tags, JSON-LD, share links, `sitemap.xml` and `robots.txt`. Find-and-replace it once the domain is known.
- **Titles and descriptions:** each page has a unique `<title>` (about 50–60 characters) and meta description (about 140–155 characters).
- **New public pages:** add them to `sitemap.xml`. Hidden pages get `<meta name="robots" content="noindex, nofollow">`.
- **Analytics:** the Meta Pixel (ID 455316720709864) is live in every `<head>`. The GA4 snippet is still commented out; enable it only after updating the Privacy Policy.
- **Structured data:**
  - `index.html`: ProfessionalService
  - `page-faq.html`: FAQPage. Keep the JSON-LD identical to the visible Q&As when editing.
  - Articles: Article. Add `datePublished` when dates are set.
- **Images:** `width`/`height` attributes on images, and `loading="lazy"` below the fold. Decorative shapes use `alt=""`.

## Global page furniture (every page)

Header, mobile menu, sticky header, footer, the scroll-to-top button (bottom-right) and the WhatsApp button (bottom-left). Reference copies are in `partials/`.
