# GuideLocal — Local Tour Guide Marketplace

Site #125 in the professional websites pipeline. An original fictional brand: a marketplace for verified local tour guides across Bangladesh.

## Pages
- `index.html` — hero search, stats, featured guides, 10 destinations, how it works, signature tours, testimonials, become-a-guide CTA
- `guides.html` — 20 guides with search, filters (destination, language, speciality, rating, group size, price slider), 5 sorts, favourites, compare up to 3
- `guide.html?id=` — profile, photo gallery, tours, verified reviews, live price calculator (date/duration/guests), message-the-guide form
- `tours.html` / `tour.html?id=` — 18 tour experiences with filters/sorts and route detail
- `booking.html` — 3-step booking (date/group/extras → traveller details + promo → bKash/Nagad/card/cash), GL- reference confirmation
- `become-guide.html` — earnings calculator + validated guide application
- `about.html`, `contact.html`, `faq.html`
- `login.html`, `signup.html`, `forgot.html` (local reset code flow), `dashboard.html` (bookings + cancellation refund rules, favourites, messages, loyalty points/tiers, profile)

## Systems (front-end, localStorage)
- Accounts with salted-hash passwords only (never plain text, never sent anywhere), persistent session, password reset
- Favourites, guide comparison, bookings saved and cancellable with refund rules, guide messages, contact messages, newsletter, guide applications
- Promo codes: LOCAL10 (10%), FIRSTTOUR15 (15%), FAMILY5 (5%), HILLDAY12 (12%)
- Loyalty points (1 per ৳100) with Bronze/Silver/Gold Explorer tiers
- Dark/light theme persisted, toasts, full form validation, phone-responsive, no dead links

## Data
20 guides across 10 destinations (Dhaka, Chattogram, Cox's Bazar, Sylhet, Khulna & Sundarbans, Rajshahi, Barishal, Rangamati & Bandarban, Saint Martin, Kuakata) with languages, specialities, experience, ratings, reviews, half/full-day BDT pricing, group limits, verification badges, bios, response times and availability. 18 tours linked to guides.

## Images
45 free-license Pexels photographs downloaded into `images/` (no hotlinking); every file, subject, source URL and license is recorded in `images/SOURCES.md`.

## Design
Deep forest green + sand + terracotta, serif display headings, map-pin motif — distinct from neighbouring pipeline sites.
