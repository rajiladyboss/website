# Image Checklist — Manidhi Digital Solutions Website

Every image slot that still shows a template placeholder and needs a real client image. Template images are temporary. Never use stock photos of people as the founder, team or clients.

**How to replace an image:**
1. Save the new file under `images/mds/` using the suggested filename.
2. Update the `src` (or `data-background`) in the listed page.
3. Update the `alt` text to describe the real image.

**Image guidelines:**
- Export JPG at ~80% quality (PNG only for logos or transparency).
- Keep each file under ~300 KB where possible.
- Avoid pink: the palette is plum `#200F23`, violet `#3A0057`, gold `#F9D402` and white.

**Status key:** ⬜ needed · 🟨 optional / nice to have

## Global

| Status | Page / section | Current file | Suggested new file | Recommended size (px) | Notes |
|---|---|---|---|---|---|
| ⬜ | All inner pages – page-title banner | `images/background/page-title-bg.jpg` | `images/mds/page-title-bg.jpg` | 1900 × 530 | Dark plum/violet texture or subtle office photo; white text sits on it |
| 🟨 | All pages – logo (header/footer) | `images/logo/mds-logo.png` | `images/mds/mds-logo-horizontal.png` + `mds-logo-white.png` | 400 × 120 (horizontal), transparent PNG/SVG | The current logo is pink; ask for a version in the approved palette |
| 🟨 | Favicon | `images/logo/favicon.png` | `images/mds/favicon.png` | 512 × 512 square | Palette version of the logo mark |
| ⬜ | Social share image (Open Graph, task 3) | – | `images/mds/og-image.jpg` | 1200 × 630 | Logo + tagline on plum |

## Home (`index.html`)

| Status | Section | Current file | Suggested new file | Recommended size (px) | Notes |
|---|---|---|---|---|---|
| ⬜ | Hero – background (all 3 slides) | `images/slider/slider-bg-1.jpg` (data-background) | `images/mds/hero-bg.jpg` | 1800 × 820 | Currently pink; needs a palette background |
| ⬜ | Hero – right-side visual (all 3 slides) | `images/slider/slider-img-1.png` | `images/mds/hero-visual.png` | 640 × 840, transparent PNG | Brand graphic, campaign mock-up or real work sample. No stock people |
| ⬜ | Hero – shape behind header | `images/slider/slider-bg-shape-1.jpg` | `images/mds/hero-shape.jpg` | 1680 × 1060 | Pink shape; recolor or replace |
| ⬜ | About – image 1 (badge "4 Phase Growth Process") | `images/about/about-1-1.jpg` | `images/mds/home-about-1.jpg` | 430 × 430 | Work sample, team at work (real), or brand graphic |
| ⬜ | About – image 2 | `images/about/about-1-2.jpg` | `images/mds/home-about-2.jpg` | 370 × 440 | |
| ⬜ | About – small overlay image | `images/about/about-1-3.jpg` | `images/mds/home-about-3.jpg` | 240 × 210 | |
| ⬜ | Why Choose Us – section background | `images/choose/bg-1-1.jpg` (data-background) | `images/mds/home-why-bg.jpg` | 1920 × 980 | Currently heavy pink |
| ⬜ | Why Choose Us – small card image | `images/choose/choose-1-1.jpg` | `images/mds/home-why-small.jpg` | 240 × 210 | |
| ⬜ | Why Choose Us – large masked image | `images/choose/choose-1-2.jpg` | `images/mds/home-why-main.jpg` | 830 × 570 | |
| ⬜ | Approach panel 1 – Tagline | `images/project/project-1-2.jpg` (data-background) | `images/mds/approach-tagline.jpg` | 1170 × 560 | |
| ⬜ | Approach panel 2 – Mission | `images/project/project-1-1.jpg` (data-background) | `images/mds/approach-mission.jpg` | 1170 × 560 | |
| ⬜ | Approach panel 3 – Vision | `images/project/project-1-3.jpg` (data-background) | `images/mds/approach-vision.jpg` | 1170 × 560 | |
| ⬜ | Stats – background | `images/shape/funfact-bg.jpg` | `images/mds/stats-bg.jpg` | 1860 × 750 | Currently pink |
| ⬜ | Services – dark section background | `images/service/bg-1-1.jpg` | `images/mds/services-bg.jpg` | 1920 × 1100 | Decorative |
| 🟨 | "Trusted By" logo strip (hidden) | `images/brand/brand-1-*.png` | `images/mds/client-new-mani-textiles.png`, `images/mds/client-sia-sports-flooring.png`, … | 200 × 80 each, transparent PNG | Only after written client permission. Then remove `d-none` from the brand section |
| ⬜ | Blog section cards (3) | `images/blog/blog-1-1.jpg`, `-1-2.jpg`, `-1-3.jpg` | same files as the blog articles below | 1200 × 750 | See "Blog" section |

## About (`page-about.html`)

| Status | Section | Current file | Suggested new file | Recommended size (px) | Notes |
|---|---|---|---|---|---|
| ✅ | Meet the Founder – portrait | `images/mds/founder-raji.jpg` (800 × 1000) | — | — | Done. The original is `images/about/Confident Indian Professional Portrait (1).png` |
| ✅ | Our Team – Keerthana, Iswarya P | `images/mds/team-keerthana.jpg`, `images/mds/team-iswarya.jpg` (640 × 800) | — | — | Done. The backgrounds differ (grey vs black); ideally reshoot on the same background |
| ⬜ | Our Team – Barani (Video Editor) | not shown yet | `images/mds/team-barani.jpg` | 640 × 800 (4:5) | Add a card to the About team section and page-team.html when the photo and approval arrive |
| ⬜ | Our Story – image | `images/about/about-2.jpg` | `images/mds/about-story.jpg` | 1170 × 750 | Office, workspace or team at work (real) |
| ⬜ | Recognition – Digital Summit 2025 panel | `images/mds/placeholder-photo.svg` | `images/mds/Digital_Summit_2025_Panel_Discussion.jpg` | 1000 × 700 | Filename as given by the client |
| ⬜ | Recognition – Digitall Sangamam 2025 panel | `images/mds/placeholder-photo.svg` | `images/mds/digitall-sangamam-2025-panel.jpg` | 1000 × 700 | |
| ⬜ | Recognition – Community Leader Session | `images/mds/placeholder-photo.svg` | `images/mds/community-leader-session.jpg` | 1000 × 700 | Digital Entrepreneurs Community session |
| 🟨 | Recognition – certificates/awards | (icons only) | `images/mds/cert-digital-marketing-ai.jpg`, `images/mds/award-10l-achiever-social-eagle.jpg` | 800 × 600 | Optional photos/scans of the certificate and award |

## Services – phase pages

| Status | Page | Current file | Suggested new file | Recommended size (px) |
|---|---|---|---|---|
| ⬜ | `service-build-your-brand.html` – intro image | `images/resource/service-details.jpg` | `images/mds/service-build-your-brand.jpg` | 1200 × 680 |
| ⬜ | `service-generate-quality-leads.html` – intro image | `images/resource/service-details-2.jpg` | `images/mds/service-generate-quality-leads.jpg` | 1200 × 680 |
| ⬜ | `service-digital-presence.html` – intro image | `images/resource/service-details-3.jpg` | `images/mds/service-digital-presence.jpg` | 1200 × 680 |
| ⬜ | `service-scale-your-business.html` – intro image | `images/resource/service4-2.jpg` | `images/mds/service-scale-your-business.jpg` | 1200 × 680 |

## Services – core pages

| Status | Page | Current file | Suggested new file | Recommended size (px) | Notes |
|---|---|---|---|---|---|
| ⬜ | `service-meta-ads.html` – intro image | `images/resource/service4-3.jpg` | `images/mds/service-meta-ads.jpg` | 1200 × 680 | e.g. an anonymized ad creative or campaign dashboard (with client permission) |
| ⬜ | `service-lead-generation.html` – intro image | `images/resource/service4-1.jpg` | `images/mds/service-lead-generation.jpg` | 1200 × 680 | e.g. a lead form / WhatsApp flow mock-up |
| ⬜ | `service-website-landing-pages.html` – intro image | `images/resource/project-details.jpg` | `images/mds/service-websites.jpg` | 1200 × 680 | e.g. a laptop/phone mock-up of a site built by MDS |
| ⬜ | `service-seo.html` – intro image | `images/resource/service4-4.jpg` | `images/mds/service-seo.jpg` | 1200 × 680 | e.g. a Google Business Profile / Search Console screenshot (client data hidden) |

The current placeholders on these pages are only 389–418 px wide but are shown at full content width, so they look soft. The real images should be at least 1200 px wide.

## Blog (task 3)

Each article's featured image is used in three places: the article header, the card on `blog.html`/home, and the sidebar thumbnail on the other articles.

| Status | Article | Current file | Suggested new file | Recommended size (px) | Notes |
|---|---|---|---|---|---|
| ⬜ | `blog-instagram-likes-not-customers.html` | `images/blog/blog-1-1.jpg` | `images/mds/blog-instagram-likes.jpg` | 1200 × 750 | e.g. phone showing an Instagram profile (no real customer data) |
| ⬜ | `blog-meta-ads-300-per-day.html` | `images/blog/blog-1-2.jpg` | `images/mds/blog-meta-ads-300.jpg` | 1200 × 750 | e.g. Ads Manager budget screen (blur account details) |
| ⬜ | `blog-reply-to-enquiries-quickly.html` | `images/blog/blog-1-3.jpg` | `images/mds/blog-reply-enquiries.jpg` | 1200 × 750 | e.g. WhatsApp Business enquiry chat mock-up |

## Hidden pages (publish later)

| Status | Page | Slot | Current | Suggested new file | Recommended size (px) | Notes |
|---|---|---|---|---|---|---|
| 🟨 | `page-team.html` | Team photos | Raji, Keerthana and Iswarya done; Barani still uses an initials placeholder | `images/mds/team-barani.jpg` | 640 × 800 (4:5) | Only with each member's consent |
| ⬜ | `case-study-new-mani-textiles.html` | Case study image | `images/resource/project-details-2.jpg` | `images/mds/case-new-mani-textiles.jpg` | 1200 × 680 | Instagram insights screenshot / sample posts, with written client permission |
| ⬜ | `case-study-sia-sports-flooring.html` | Case study image | `images/resource/project-details-3.jpg` | `images/mds/case-sia-sports-flooring.jpg` | 1200 × 680 | Ads Manager results screenshot (with dates), with written client permission |
| 🟨 | Home "Trusted By" strip | Client logos | `images/brand/brand-1-*.png` | `images/mds/client-*.png` | 200 × 80 | Only after permission |

## Already done

- `images/mds/og-image.jpg` (1200 × 630): the social share image, with the logo on plum. Replace it if the logo is recoloured.
- `images/mds/placeholder-photo.svg`: the neutral "Photo coming soon" placeholder used on the About page's recognition cards.

## Pages without image slots

`page-services.html`, `page-industries.html`, `page-contact.html`, `page-quote.html`, `page-faq.html`, `page-careers.html`, the legal pages and `page-404.html` use icons only, so they need no images.
