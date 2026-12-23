# Launch Checklist — Manidhi Digital Solutions Website

Everything still needed before the site goes live. Tick items off as they are completed.

## 1. From the client

### Photos and images
- [ ] Client photos for every slot in `IMAGE_CHECKLIST.md` (hero, about, why-us, approach panels, service pages, blog images, page-title banner)
- [x] **Founder photo** added (`images/mds/founder-raji.jpg`)
- [x] Team photos for Keerthana and Iswarya added; both appear in the About page team section
- [ ] **Written approval** from Keerthana and Iswarya to appear on the website
- [ ] **Barani's** photo and approval, before he is added to the About page and `page-team.html` is published
- [ ] Event photos for the About page recognition cards (Digital Summit 2025, Digitall Sangamam 2025, community session)
- [ ] Replace or recolour images with **baked-in pink**:
  - **Heavily pink:** `images/choose/bg-1-1.jpg`, `images/slider/slider-bg-shape-1.jpg`, `images/shape/funfact-bg.jpg`, `images/shape/contact-1-1.png`, `images/shape/contact-1-2.png`, `images/shape/cta-1-2.png`, `images/slider/slider-img-1.png`, `images/blog/blog-1-1.jpg`, `images/resource/service-details.jpg`, `images/resource/service-details-2.jpg`, `images/resource/service4-2.jpg`, `images/resource/service4-4.jpg`, `images/resource/project-details-3.jpg`, `images/choose/choose-1-2.jpg`
  - **Lighter pink:** `images/slider/slider-bg-1.jpg`, `images/about/about-1-2.jpg`, `images/about/about-2.jpg`, `images/project/project-1-1.jpg`, `images/shape/contact-1-3.png`, `images/shape/cta-1-1.png`, `images/shape/title-shape-1-1.png`
- [ ] **Logo:** the current logo (`images/logo/mds-logo.png`) and favicon are pink. Confirm whether a palette version (plum/violet/gold) is needed, then also regenerate `images/mds/og-image.jpg`.

### Permissions and verification
- [ ] Written permission to show client logos ("Trusted By" strip on the home page: New Mani Textiles, Sia Sports Flooring, others)
- [ ] **New Mani Textiles case study:** written approval, and **verify 80,000 vs 90,000 followers** with Instagram account insights (screenshots)
- [ ] **Sia Sports Flooring case study:** written approval, campaign dates, Ads Manager screenshots
- [ ] **Genuine testimonials** (name, role, company, quote, photo/logo with permission). There is no testimonial section yet; add one only with real testimonials.
- [ ] **Keerthana's designation:** the title "Sales Executive" doesn't match the coordination bio. Confirm which is correct.
- [ ] **Careers:** confirm hiring status and any current openings (`page-careers.html` has a `CONFIRM WITH CLIENT` comment)

### Content review
- [ ] Raji's review of the 3 blog articles. Then add the **publish dates**: visible meta (see the TODO comment in each article) and `datePublished` in the Article JSON-LD. Remove the `DRAFT` comments.
- [ ] Client review of copy written on her behalf: service intros, "Who it's for" sections, industry descriptions, extra FAQs, careers text
- [ ] **Colour palette:** confirm with the client. Questionnaire answer 1.1 mentioned pink accents, but the approved palette (plum `#200F23`, violet `#3A0057`, gold `#F9D402`, white) has no pink. The site currently follows the 4-colour palette.

### Legal
- [ ] **Legal review** of `page-privacy-policy.html` and `page-terms.html` (both marked `DRAFT`). Fill in the "Last updated" date.
- [ ] Confirm the governing-law jurisdiction in the Terms (Tamil Nadu courts, or a specific city such as Chennai/Tiruvallur).
- [ ] Name a grievance officer if required (the policy currently uses the business email).

## 2. Accounts, IDs and settings

- [ ] **Web3Forms access key:** create a free key at web3forms.com (using the inbox that should receive leads) and paste it into `WEB3FORMS_ACCESS_KEY` at the top of `js/mds-forms.js`. Then submit a test enquiry on the home, contact and quote forms.
- [ ] **Domain:** buy or confirm it, then find-and-replace `https://www.YOURDOMAIN.com` across all `.html` files, `sitemap.xml` and `robots.txt`. It appears in canonical tags, Open Graph tags, JSON-LD and blog share links.
- [ ] **Hosting:** choose a host. Static hosting is enough (Netlify, Cloudflare Pages, GitHub Pages, or cPanel/Apache shared hosting). `.htaccess` only works on Apache; on other hosts, set `page-404.html` as the 404 page in the host settings.
- [ ] **Domain email** (e.g. hello@yourdomain): once set up, replace `manidhidigitalsolutions@gmail.com` site-wide, in the Privacy Policy and Terms, and in `MDS_BRAND_FACTS.md`.
- [ ] **Google Analytics 4:** create a property and paste the `G-XXXXXXX` ID into the commented GA4 block in every page `<head>`, then uncomment it.
- [x] **Meta Pixel:** live on all pages (Pixel ID 455316720709864, PageView), Privacy Policy section 6 updated. After deploy, confirm in Meta Pixel Helper and Events Manager → Test Events. Consider a cookie notice.
- [ ] **Google Search Console:** verify the domain and submit `sitemap.xml`.
- [ ] **Google Business Profile:** add the profile link to the footer, the contact page and the `sameAs` list in the home page JSON-LD.
- [ ] Check that the WhatsApp number (+91 90801 98927) is a WhatsApp Business account with greeting and away messages.

## 3. Publishing hidden pages later

These pages are built but hidden: noindex, and not in the nav, footer or sitemap.

| Page | Needs before publishing |
|---|---|
| `page-team.html` | Member approvals, professional photos, Keerthana's designation |
| `case-studies.html` | At least one approved case study |
| `case-study-new-mani-textiles.html` | Written approval, verified follower numbers, screenshots |
| `case-study-sia-sports-flooring.html` | Written approval, campaign dates, screenshots |
| Home "Trusted By" strip (`index.html`, `d-none`) | Logo permissions and logo files |

**To publish one:**
1. Remove `<meta name="robots" content="noindex, nofollow">` from the page.
2. Add a link to the page in the nav or footer (edit `partials/`, then copy to every page).
3. Add the page to `sitemap.xml`.

## 4. Final checks before launch

- [ ] Every form delivers to the inbox (home, contact, quote)
- [ ] Test on a real phone: menu, WhatsApp button, forms, map
- [ ] Run Lighthouse / PageSpeed Insights on home, a service page and a blog article
- [ ] Test social sharing with the Facebook Sharing Debugger and the LinkedIn Post Inspector (after the domain is live)
- [ ] Check `https://` works and that `http://` and `non-www` redirect to the main domain

## 5. Deploy: what to upload

**Upload:**
- All `*.html` files in the project root
- `css/`, `js/`, `fonts/`, `images/`
- `sitemap.xml`, `robots.txt`, `.htaccess`

**Do not upload:**
- `scss/` (outdated source; recompiling it would undo the brand colours)
- `partials/` (reference copies only)
- `*.md` files (`PROJECT_SUMMARY.md`, `MDS_BRAND_FACTS.md`, `IMAGE_CHECKLIST.md`, `LAUNCH_CHECKLIST.md`)
- `LOGO.png` and `Manidhi_Digital_Solutions_Website_SEO_Brand_Profile.pdf`
- `.git/` and `.gitignore`
- `js/jquery.validate.min.js` and `js/jquery.form.min.js` (unused, but harmless if uploaded)
