# Nestigo — Website

A modern, fully responsive static website for Nestigo, a platform helping students and young professionals find safe, affordable, verified PG accommodations.

Built with **HTML5, CSS3, and Vanilla JavaScript only** — no frameworks, no backend, no database.

## Folder structure

Every file lives in **one single folder** — no subfolders. This keeps all `<link>`, `<script>`, and `<img>` paths flat and simple (e.g. `href="base.css"`, `src="main.js"`, `src="logo.jpeg"`), so the site works no matter where the folder is copied or hosted.

```
nestigo/
├── index.html          Home page (hero, features, how it works, listings, testimonials, FAQ)
├── about.html           Company story, mission, vision, values, stats
├── services.html        Verified listings, pricing, safety, location, booking, support
├── listings.html        PG listing cards + filter bar (UI only)
├── contact.html         Contact form, office details, map placeholder, socials
├── variables.css        Design tokens: colors, type scale, spacing, shadows, motion
├── base.css             Reset, typography, utility classes, loader, reveal animation base
├── components.css       Navbar, buttons, cards, forms, footer, badges, accordion, etc.
├── layout.css           Hero sections & page-specific structural layout
├── animations.css       Keyframes and motion utility classes
├── responsive.css       Media queries (tablet, mobile, small mobile)
├── main.js              All interactivity (see numbered sections inside the file)
└── logo.jpeg            Brand logo (also used as favicon)
```

**Important:** if you add new pages or assets later, keep everything in this same folder and reference files by name only (e.g. `logo.jpeg`, not `images/logo.jpeg`) — don't reintroduce subfolders unless you update every reference across all 5 HTML files to match.

## Design system

Colors, typography, and layout are derived directly from the Nestigo logo (a forest-green-to-warm-orange nest/pin holding a little bedroom):

- **Forest green** (`--forest-700`) — trust, safety, primary actions
- **Warm orange** (`--orange-500`) — energy, CTAs, price highlights
- **Cream neutrals** — warm page backgrounds instead of stark white/gray
- **Display font:** Bricolage Grotesque (headings) · **Body font:** Inter

The recurring **teardrop "pin" shape** (`--radius-pin`) echoes the logo's map-pin/house silhouette and appears on verified badges, icon tiles, and contact icons as the site's signature visual motif.

## JavaScript features (`js/main.js`)

1. Page loader (fade out on load)
2. Sticky navbar (background/shadow on scroll)
3. Mobile menu toggle (slide-in panel + overlay)
4. Smooth scroll for on-page anchors
5. Active navigation highlighting per page
6. Scroll-reveal animations (IntersectionObserver)
7. Animated stat counters (count-up on scroll into view)
8. FAQ accordion
9. Scroll-to-top button
10. PG listings filter bar (UI-only, cosmetic feedback)
11. Contact form (UI-only, client-side validation + success message)

## Notes on placeholder content

- Listing photos and profile photos use public placeholder image services (`picsum.photos`, `i.pravatar.cc`) — swap the `src` attributes for real photography before launch.
- The Google Maps section on the Contact page is a **static placeholder** — embed a real `<iframe>` map when ready.
- All forms (search bar, filter bar, contact form) are **UI only** — there is no backend. Wire them up to your own API/service when ready.

## How to run

No build step needed. Just open `index.html` in a browser, or serve the folder with any static file server, e.g.:

```
npx serve .
```
