# Leasing content and launch checks

This redesign uses Ithaca Home's existing information with a shorter path from layout to tour or inquiry. The prototype is not a live inventory or booking system.

- The original [homepage](https://www.ithacahome.com/) supplies property names, neighborhood information, and the direct leasing contacts.
- The [Plaza East listings](https://www.ithacahome.com/copy-of-summerhill-townhouses) and [Summerhill listings](https://www.ithacahome.com/copy-2-of-plaza-east-luxury-townhou) supply the layout counts and reference drawings. The nine original drawings are local WebP assets under `assets/floorplans/`, rather than links to the legacy PDFs. The separately listed Summerhill 3-bedroom, 2-bath layout does not have a matching drawing there; renters can ask leasing for it. The Plaza East 4.5-bath drawing is for 3 bedrooms plus a guest room; the legacy inventory labels it 4 bedrooms. Keep the discrepancy visible pending confirmation.
- The [original FAQ](https://www.ithacahome.com/faq-s) supports lease, sublet, furnishing, internet and pet questions. The separate Plaza East page describes laundry hookups where appliances may vary. The site should not guarantee equipment, fees, utility inclusion, or subletting terms for an individual home.
- Older availability pages advertise 2020 inventory and are not reliable. Do not treat legacy prices or availability as current. The December reference amounts below were cross-checked against the property’s current third-party listing; only leasing can confirm a particular home’s rent and availability.
- The inquiry form is a request, not a lease, reservation, or tour confirmation. Before switching domains, confirm real inbox delivery, the sender setup, and the person responsible for responding. This change does not alter the endpoint, delivery provider, or domain.

## December 2 renter comparison

- The official site puts virtual tours and the FAQ in primary navigation and shows a base rent for each layout. The Vercel redesign now preserves those paths, displays the same ten reference rents (checked December 2, 2026), and keeps floor plans, model tours and layout-specific inquiries together. Do not change the reference date without rechecking all ten prices against the [property's published listing](https://www.apartments.com/plaza-east-summerhill-townhouses-ithaca-ny/przvhlr/#availabilitySection) or an updated table from leasing. The amounts are not live inventory, guarantees or estimates of total monthly cost.
- The four linked Matterport models are labeled by published bedroom/bath counts: Summerhill 2/2.5, 3/2.5, 3/3.5 and the Plaza East 4.5-bath plan. Their preview images are the public thumbnails supplied by the same Matterport models. They show representative homes, not the actual unit on offer. Do not assign unlabeled property-gallery photos or other tours to specific units without leasing confirmation.
- The original English pages and all four localized guides share the same renter paths. Contact routing, email provider, and the live custom domain are not changed.

## December 3 amenities update

- Chase supplied the updated Plaza East and Summerhill residence descriptions. Preserve Plaza East’s furniture-on-request wording and Summerhill’s unfurnished policy. Plaza East laundry is described by unit: the separate legacy page lists hookups and says only some units come with machines, so confirm equipment with leasing rather than guaranteeing it. The furnished gallery photos are illustrative.
- The source copy’s bus frequency is approximate. Route 82 times and days vary; link the current TCAT timetable rather than promising an all-day interval. Keep all currently published layout options and distinguish reference drawings from unit-specific plans.
