# Project Summary — Manidhi Digital Solutions Website

> Current status after tasks 1–3 (31 Oct 2026). The original template audit is in git history (commit `616b1ca`).

Static HTML site built from a ThemeForest digital-marketing template and fully rebranded for **Manidhi Digital Solutions (MDS)**, Gummidipoondi, Tamil Nadu. Tagline: "Clarity → Drives → Strategy".

**Related files:**
- `MDS_BRAND_FACTS.md`: brand facts, colours, fonts, forms and nav rules
- `IMAGE_CHECKLIST.md`: image slots waiting for client photos
- `LAUNCH_CHECKLIST.md`: everything needed before go-live

## Tech at a glance

- **Template:** Bootstrap 5 template + jQuery/GSAP/Swiper. No build step.
- **Brand styles:** all in `css/mds-custom.css`, loaded after `css/style.css`. Don't recompile `scss/`.
- **Palette:** plum `#200F23`, violet `#3A0057`, gold `#F9D402`, white. Fonts: Poppins (headings) and Inter (body).
- **Forms:** `class="mds-form"` + `js/mds-forms.js` (Web3Forms; the access key is still a placeholder).
- **Page scripts:** `js/mds-quote.js` (quote page package pre-select), `js/mds-share.js` (blog share links).
- **Shared markup:** the header, footer, WhatsApp button and scroll-to-top button are identical on every page. Reference copies are in `partials/`.
- **SEO:** every page has a unique title and description, canonical, Open Graph and Twitter tags, a live Meta Pixel and a commented GA4 block. The domain placeholder is `https://www.YOURDOMAIN.com`.

## Public pages (22, all in `sitemap.xml`)

| Page | Status |
|---|---|
| `index.html` – Home | ✅ Client content. Hero (3 slides), about, 4 service phases, industries, why us, approach, stats, enquiry form, blog, CTA. ProfessionalService JSON-LD. **Images are placeholders.** |
| `page-about.html` – About | ✅ Story, founder ("RK" placeholder, no photo yet), mission/vision, why us, 7 steps, stats, recognition (photo placeholders), CTA |
| `page-services.html` – Services overview | ✅ |
| `service-build-your-brand.html`, `service-generate-quality-leads.html`, `service-digital-presence.html`, `service-scale-your-business.html` – 4 phase pages | ✅ Placeholder images |
| `service-meta-ads.html`, `service-lead-generation.html`, `service-website-landing-pages.html`, `service-seo.html` – 4 core SEO pages | ✅ 750–970 words each. Placeholder images |
| `page-industries.html` – 12 industries | ✅ |
| `page-contact.html` – Contact | ✅ 4 info cards, full enquiry form, map |
| `page-quote.html` – Request a Quote | ✅ 3 packages (no prices), next steps, full form with package pre-select |
| `page-faq.html` – FAQ | ✅ 11 Q&As in 3 groups, FAQPage JSON-LD |
| `page-careers.html` – Careers | 🟨 Hiring status to confirm |
| `blog.html` + 3 articles | 🟨 **Drafts:** need Raji's review and publish dates. Article JSON-LD. Placeholder images |
| `page-privacy-policy.html`, `page-terms.html` | 🟨 **Drafts:** need owner + legal review and a "Last updated" date |

## Hidden pages (noindex; not in nav, footer or sitemap)

| Page | Waiting for |
|---|---|
| `page-team.html` (4 members, initials placeholders) | Member approvals, photos, Keerthana's designation |
| `case-studies.html`, `case-study-new-mani-textiles.html`, `case-study-sia-sports-flooring.html` | Client permission, verified figures (80,000 vs 90,000 followers), screenshots |
| Home "Trusted By" logo strip (`d-none`) | Logo permissions and files |
| `page-404.html` (noindex by design) | — (`.htaccess` points to it on Apache hosting) |

## Removed from the template

- **Pages:** 7 demo home pages, 5 shop pages, pricing, projects, project/team/service details, testimonials, news.
- **Folders and files:** documentation, plugin downloads, `includes/` (it contained the template author's SMTP password).
- **Images:** 226 unused image files.
- **Content:** all demo text and contact details.

## Remaining TODOs (details in `LAUNCH_CHECKLIST.md`)

- Client photos and images; replace or recolour images with baked-in pink
- Founder and team photos and consent; client logo and case study permissions; genuine testimonials
- Web3Forms access key; domain (replace YOURDOMAIN); hosting; domain email
- GA4 / Search Console / Meta Pixel IDs; Google Business Profile link
- Legal review of Privacy and Terms; Raji's review and dates for the 3 articles; careers status
- Confirm the colour palette with the client (pink logo; questionnaire mentioned pink accents)
