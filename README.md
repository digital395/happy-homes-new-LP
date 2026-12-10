# Happy Homes

Next.js (App Router), React, TypeScript, Tailwind CSS, GSAP ScrollTrigger, Motion, Lucide, React Bits (FoldText, Lanyard).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```
Needs Node 20.9 or newer.

## Replace before launch

| What | Where |
| --- | --- |
| **All images are labelled placeholders.** Drop real files in `public/images` and update paths | `src/data/images.ts` |
| **Hero videos** (grey 10s placeholders): desktop `public/videos/hero.mp4`, phones (up to 767px wide) `public/videos/hero-mobile.mp4`. Posters: `hero-poster.webp`, `hero-poster-mobile.webp` | `heroVideo` in `src/data/images.ts` |
| Navbar and form fade in when the video reaches this second (default 5) | `HERO_REVEAL_AT` in `src/lib/heroReveal.ts` |
| Final section uses ONE composite image (family + background) | `ctaImage` in `src/data/images.ts`, `public/images/cta-image.webp` |
| Hero video entrance easing | `HERO_EASE` in `src/lib/animations.ts` |
| **Enquiry form sends nothing yet.** Set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` (JSON POST) or edit | `src/lib/enquiry.ts` |
| Email and phones: dummy values copied from the design | `src/data/content.ts` |
| Form consent text says "Jain's Homes" (as in the design); heading says "Choss Us" (as in the design) | `src/data/content.ts` |
| Social profile URLs | `src/data/content.ts` |
| FAQ answers marked `needsClientAnswer` (only answer 1 is in the design) | `src/data/faq.ts` |
| Brochure PDFs and project page links (buttons currently go to the footer) | `src/data/projects.ts` |
| Support, Blog, Partners, Terms of Service pages (shown in the menu, not linked) | `src/data/navigation.ts` |
| First gallery title and third gallery size (cut off in the design) | `src/data/interiors.ts` |

## Notes
- Font: Montserrat (SIL OFL) from `public/fonts`, registered only in `src/app/globals.css`. To use your own files, change the `@font-face` rule there.
- `src/components/react-bits`: FoldText and Lanyard (MIT + Commons Clause, licence included), excluded from lint. Lanyard is the version you supplied.
- Animations always run. To honour the visitor's "reduce motion" setting, set `RESPECT_REDUCED_MOTION = true` in `src/lib/animations.ts`.
- Projects: each card hangs a Lanyard (front = project image, back = project details) on screens 768px and wider with WebGL; other devices show the plain photo.
