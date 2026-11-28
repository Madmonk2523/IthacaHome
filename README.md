# IthacaHome — editorial residence website

Static website for Plaza East Apartments & Townhouses and Summerhill Townhouses, East Hill, Ithaca, New York.

## Pages and leasing features
- `/`: photo-led red-and-gold homepage, one floor-plan finder across both residences, reviews, and leasing FAQ.
- `/plaza-east.html` and `/summerhill.html`: property photos, amenities, filterable layout types, original floor-plan drawings, and prefilled leasing links.
- `/neighborhood.html`: East Hill, transportation, directions, Cornell, and Ithaca College.
- `/contact.html`: tour or rental inquiry and direct leasing contact.
- `/es.html`, `/fr.html`, `/pt.html`, and `/zh.html`: Full localized rental experiences in Spanish, French, Portuguese, and Simplified Chinese. Each version includes the layout finder and drawings, photo galleries, neighborhood details, FAQ, and inquiry form.
- `/privacy.html`: privacy information for owner review.
- `assets/leasing-chat.js` and `assets/leasing-chat.css`: On-page guide with fixed language packs for English, Spanish, French, Portuguese and Simplified Chinese. Fixed answers run locally; questions are not sent or stored. Its inquiry links carry only an allowlisted request type and layout preferences. It does not make bookings.

See [Leasing content and launch checks](LEASING-CONTENT.md) for source notes and items to confirm before a domain switch.

## Location information
- East Hill Plaza and the TCAT stop are about a three-minute walk away; Cornell is about a 15-minute walk or three-minute drive.
- TCAT Routes 82 and 51 serve the East Hill Plaza stop. Link to current schedules is on the neighborhood page.
- Distance and route details originate from the current IthacaHome website and should be reconfirmed before launch.

## Photography / important preservation instruction
- 13 photos are in `/assets/*.webp` in this local build and in the repository.
- 22 archived property-gallery photos already live on GitHub at `/assets/property-gallery/{plaza-01..12,summerhill-01..10}.webp`. **Do not delete or replace that directory during upload.**
- Every image used in the site is hosted as a local project path; **none** load from the old Wix website.
- `photo-manifest.json` lists all placements. Identical image use is not deliberately repeated across pages.

## Leasing form
- The contact page posts JSON to `/api/inquiry` (Vercel serverless handler already in repository).
- Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and optionally `CONTACT_TO_EMAIL` in the Vercel environment.
- `CONTACT_FROM_EMAIL` must be an authorized sender for the email service.
- Until configured, the endpoint returns a visible 503 and the form shows the direct leasing email—do not claim messages were sent.
- Owner should approve text, privacy policy, prices/availability, pet rules and photos before launch.

## Development
- Serve from repo root with `python -m http.server 8000` for static pages; the API route requires Vercel to actually send emails.
- `python build.py` validates all six pages, stylesheet/script links and photo uniqueness.
- `node --check assets/site.js` validates JavaScript syntax.
- `python build.py` regenerates the six HTML pages, sitemap, Vercel redirects and favicon from the reviewed content.

## Launch
- Import connected GitHub repository into Vercel (static preset / no build command), or use its existing GitHub-connected Vercel project.
- Keep the original domain and email DNS untouched until the preview, form, and owner review pass.
- Confirm old Wix URLs redirect properly and `robots.txt` / `sitemap.xml` resolve after domain change.


## Design refinement V11
The homepage opens with `/assets/residences-autumn.webp` (an owner-provided courtyard photo), moved from the homepage neighborhood preview. No image is used twice across the six-page site. Desktop and phone layouts have been rebalanced in the single `/assets/site.css` stylesheet. Review `DESIGN-AUDIT.md` and `photo-manifest.json`.
