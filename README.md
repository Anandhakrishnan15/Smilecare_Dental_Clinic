# Smilecare Dental Clinic website

A responsive React and Vite website for Smilecare Dental Clinic. The design uses the supplied violet, dental-blue and lavender palette, Manrope typography, editorial layouts and clear enquiry paths. Clinic details, treatment availability, clinician profiles and patient feedback are kept separate from page presentation so the owner can replace provisional content safely.

## Architecture

- `src/App.jsx` defines routes, page-level code splitting, global structured data and the application error boundary.
- `src/components/layout/` contains the sticky navigation, footer, page shell, back-to-top control, scroll progress indicator and error screen.
- `src/components/common/` contains reusable page heroes, SEO metadata, motion reveals, photographic gallery, cards, accessible FAQ accordions and the transparent tooth artwork.
- `src/components/forms/` contains the enquiry form, Zod schema and configurable submission service.
- `src/pages/` contains Home, About, Treatments, Contact, Privacy Policy, Terms and the custom 404 page.
- `src/data/` is the content source for business details, image URLs, navigation, doctors, treatments, testimonials and legal copy.
- `src/seo/` builds structured data from business details. No ratings, review counts, opening hours or clinician credentials are fabricated.
- `public/images/smilecare-tooth-cutout.png` is the provided transparent-background tooth image used in the homepage hero, with a pulsing glow, gentle hover movement and scroll-linked travel into the Welcome section's image area.
- `src/utils/analytics.js` emits named events to an existing GTM `dataLayer` or GA4 `gtag` integration without loading either service or sending duplicate events.
- `src/entry-server.jsx` and `scripts/prerender.mjs` prerender the six public pages at build time. React Helmet metadata is included in each generated HTML file; page content is present before client JavaScript loads.
- `src/index.css` provides the responsive editorial design system with larger typography, bright purple/lavender sections, split photography layouts and deliberate mobile compositions. Tailwind CSS is configured for future utility-based additions.

## Requirements

- Node.js 20 or newer
- npm

## Install and run

From this directory:

```powershell
npm install
npm run dev
```

Vite prints a local development URL. To create and preview the production build:

```powershell
npm run build
npm run preview
```

The production build runs Vite for the browser, creates an SSR bundle used only for prerendering, and emits static HTML for `/`, `/about-us`, `/treatments`, `/contact-us`, `/privacy-policy`, and `/terms-and-conditions` as clean-URL-compatible HTML files, plus a `404.html` document. `dist-server/` is a temporary build output and is not required by the deployed site.

## Contact enquiry integration

The form validates name, mobile number, optional email, date, time, reason, message and privacy consent. It **does not claim an appointment is booked**. Until an endpoint is configured, submission displays a clear setup message and offers WhatsApp as an alternative.

1. Copy `.env.example` to `.env`.
2. Set `VITE_CONTACT_FORM_ENDPOINT` to the clinic's HTTPS form/API endpoint.
3. Configure the endpoint to accept a JSON `POST` and return a successful `2xx` status only when the enquiry has actually been received.
4. Configure the clinic's verified WhatsApp number in `src/data/clinicData.js`.

The phone number, street address and opening hours currently come from the supplied project brief and are marked unverified in `src/data/clinicData.js`. Confirm them, confirm that the number supports WhatsApp, and set `contactDetailsVerified` to `true` only after the clinic approves them. Add the clinic's direct Google review URL to `googleReviewUrl`; the site intentionally does not invent a review profile or patient testimonials.

The browser must never contain private API keys, mail credentials or other secrets. Use a protected backend or form provider for those integrations.

## Hosting and direct routes

Deploy the contents of `dist/` to a static host. Each route is prerendered to an HTML file, allowing static hosts to serve the correct page on direct visits and refreshes without an SPA rewrite. `public/robots.txt` and `public/sitemap.xml` are copied to the build output.

- **Netlify:** use `npm run build` as the build command and `dist` as the publish directory. Netlify serves generated route files directly and uses `dist/404.html` for unknown paths.
- **Vercel:** use the Vite preset, `npm run build` and `dist` as the output directory. `vercel.json` enables clean URLs; do not rewrite every request to the root `index.html`, because that can mask the correct 404 response.
- For any other host, configure clean-URL mapping from each route to its corresponding `.html` file and map unknown URLs to `404.html` with an HTTP 404 status.

The React router still provides client-side navigation. `ScrollToTop` resets the viewport on route changes while in-page hash links retain smooth scrolling.

## SEO launch checklist

- Replace `VITE_SITE_URL` with the clinic's canonical HTTPS domain. Update `public/sitemap.xml` and `public/robots.txt` to the same domain.
- Set `VITE_GOOGLE_SITE_VERIFICATION` only after verifying the site in Search Console.
- Review every generated route's title, description, canonical, Open Graph tags and JSON-LD after building.
- Confirm business address, phone, email, map URL and clinic identity before publishing local structured data. Business name and city are supplied; street address and direct contact details are still provisional.
- The sitemap contains only the six public content pages; the not-found page is excluded.
- Rebuild and deploy after changing metadata or content.
- Analytics and tag-manager IDs are documented in `.env.example` but are intentionally not loaded until the clinic configures them and its consent/privacy requirements.
- Appointment CTA clicks, phone clicks, WhatsApp clicks, treatment links and successful enquiry submissions dispatch `appointment_cta_click`, `phone_click`, `whatsapp_click`, `treatment_link_click` and `contact_form_submission` events. Configure GTM/GA4 and consent before launch; no analytics script is loaded by default.
- Confirm service availability before making treatment pages indexable with service-specific claims or keywords. The current service list is marked provisional.
- Replace external image URLs with clinic-owned or appropriately licensed optimized assets before launch.
- Ask the clinic owner to review the privacy policy and terms. These drafts do not claim legal compliance.

## Clinic details to replace or verify

- Complete street address and map embed/directions link
- Verify the supplied phone/WhatsApp number, full address and opening hours; add an approved email address
- Approved clinic logo asset and clinic-owned or appropriately licensed photographs
- Direct Google review profile URL and social links
- Appointment/contact endpoint and data handling/retention process
- Confirmed treatments, descriptions and treatment-related FAQs
- Clinician names, current credentials, biographies and approved portraits
- Clinic history, facilities, accessibility information and owned photographs
- Patient testimonials only with explicit permission; current copy is clearly marked as placeholder, not a review
- Approved privacy policy, terms, data controller details and legal review
- Production domain, sitemap URL, Search Console verification and optional analytics setup

## Visual and content notes

The default image catalog is centralized in `src/data/images.js`; doctors have a separate profile data module. Image sources are temporary Pexels CDN URLs and should be replaced with clinic-owned or appropriately licensed photography. Avoid publishing placeholder clinician information, service availability, patient feedback or contact details as verified facts.
