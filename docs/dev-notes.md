# Dev Notes

## 2026-05-19 - Session Summary

### Completed
- Started `D:\work\hvac-demo-system` as the HVAC demo website production workspace.
- Set up Vite, React, TypeScript, Tailwind CSS, shadcn-style component structure, and GitHub Pages build scripts.
- Added initial product, design, architecture, demo production, and sales flow documentation.

### Files Changed
- Initial scaffold files and project documentation.

### Decisions Made
- Public brand is GEMFIELD CONSULTING.
- Public demos use live URLs instead of screenshot-first presentation.
- GitHub Pages is the initial hosting target.
- shadcn/ui is used as component source, not visual direction.

### How to Test
- Run `npm run build`.
- Run `npm run dev` and open the local URL.

### Next Steps
- Publish to GitHub after the first clean build and visual QA.

## 2026-05-19 - Visual Quality Gate

### Completed
- Added the rule that templates must include a demo logo, HVAC visual/background, and restrained animation pass before expanding the template library.
- Added a reusable demo logo component and HVAC hero visual component.
- Replaced the illustrative HVAC hero background with a realistic local photo asset.

### Files Changed
- `src/components/site/DemoLogo.tsx`
- `src/components/site/HvacHeroVisual.tsx`
- `public/demo-hvac-hero.svg`
- `public/hvac-technician-condenser.jpg`
- `src/features/demo-pages/DemoPage.tsx`
- `src/style.css`
- `DESIGN.md`
- `AGENTS.md`

### How to Test
- Run `npm run build`.
- Open a demo route and confirm the logo, hero picture/background, and animations are visible on desktop and mobile.

## 2026-05-19 - GSAP ScrollTrigger Layer

### Completed
- Added GSAP and `@gsap/react` for scoped React animations.
- Added a reusable demo-page animation hook with hero choreography, ScrollTrigger section reveals, staggered cards, and subtle hero-photo motion.
- Preserved reduced-motion behavior for users who prefer less motion.

### Files Changed
- `package.json`
- `package-lock.json`
- `src/features/demo-pages/useHvacDemoAnimations.ts`
- `src/features/demo-pages/DemoPage.tsx`
- `src/components/site/HvacHeroVisual.tsx`
- `src/style.css`
- `DESIGN.md`

### How to Test
- Run `npm run build`.
- Open a demo route, scroll through the page, and confirm sections reveal smoothly without console errors.

## 2026-05-19 - Template Structure Variation

### Completed
- Added template-specific section order, hero-layout metadata, service framing, process framing, and specialty blocks.
- Refactored demo body rendering into a template-aware content layer so demos can vary structure without duplicating full pages.
- Added production rules to prevent mass-produced clone layouts.

### Files Changed
- `src/data/demoTemplates.ts`
- `src/features/demo-pages/DemoPage.tsx`
- `src/features/demo-pages/TemplateContent.tsx`
- `DESIGN.md`
- `AGENTS.md`
- `docs/architecture.md`
- `docs/demo-production-sop.md`
- `docs/dev-notes.md`

### How to Test
- Run `npm run build`.
- Open at least two demo routes and confirm the section order and specialty sections differ.

## 2026-05-19 - Additional Niches

### Completed
- Added non-HVAC templates for automotive repair, veterinary care, healthcare clinic, and home cleaning.
- Added invented sample businesses for each new niche.
- Added niche-specific realistic hero photos and demo labels so non-HVAC demos do not inherit HVAC visuals.
- Updated homepage language from HVAC-only to broader niche demo production while preserving HVAC-specific routes.

### Files Changed
- `src/data/demoTemplates.ts`
- `src/data/businesses.ts`
- `src/App.tsx`
- `src/components/site/DemoLogo.tsx`
- `src/components/site/HvacHeroVisual.tsx`
- `public/auto-repair-shop.jpg`
- `public/veterinary-care.jpg`
- `public/healthcare-clinic.jpg`
- `public/home-cleaning.jpg`
- `PRODUCT.md`
- `README.md`

### How to Test
- Run `npm run build`.
- Open the new demo routes and confirm each niche has distinct service/process/specialty copy.

## 2026-05-19 - Per-Template Visual Themes

### Completed
- Added per-template visual theme tokens for typography, page background, surfaces, borders, radius, muted text, hero overlay, and section tint.
- Wired the demo page, shared card component, section headers, and section backgrounds to use theme variables.
- Added production rules so future demos cannot all inherit the same typography and colors.

### Files Changed
- `src/data/demoTemplates.ts`
- `src/features/demo-pages/DemoPage.tsx`
- `src/features/demo-pages/TemplateContent.tsx`
- `src/components/ui/card.tsx`
- `src/components/site/SectionHeader.tsx`
- `src/style.css`
- `DESIGN.md`
- `AGENTS.md`
- `docs/dev-notes.md`

### How to Test
- Run `npm run build`.
- Open automotive, veterinary, and cleaning routes and confirm the typography/color/radius treatment is different.

## 2026-05-19 - Niche-Specific Remodel Pass

### Completed
- Split automotive, cleaning, veterinary, and healthcare demos into niche-specific page compositions instead of sending them through the shared demo renderer.
- Added an automotive diagnostic repair-shop layout with symptom intake, service lanes, verification strip, estimate pathway, and shop-specific CTA.
- Added a cleaning package-booking layout with package comparison, instant scope builder, recurring-service rhythm, and rounded bright visual language.
- Added a veterinary appointment-care layout with image-first storytelling, care categories, visit preparation, and softer trust messaging.
- Added a healthcare clinic layout with patient routing, intake reminders, compliance-safe notes, and restrained clinical styling.
- Loaded distinct font families where needed so typography differences are visible instead of falling back to similar system fonts.
- Added the rule that cloned-feeling niches should get their own composition under `src/features/demo-pages/niches`.

### Files Changed
- `src/features/demo-pages/niches/automotive/AutomotiveDemoPage.tsx`
- `src/features/demo-pages/niches/cleaning/CleaningDemoPage.tsx`
- `src/features/demo-pages/niches/veterinary/VeterinaryDemoPage.tsx`
- `src/features/demo-pages/niches/healthcare/HealthcareDemoPage.tsx`
- `src/features/demo-pages/DemoPage.tsx`
- `src/data/demoTemplates.ts`
- `src/style.css`
- `AGENTS.md`
- `DESIGN.md`
- `docs/architecture.md`
- `docs/dev-notes.md`

### Decisions Made
- Shared data remains the production engine, but visual composition can diverge by niche when data/theme variation is not enough.
- Non-HVAC demos now own their top-level experience: hero skeleton, section modules, CTA language, card treatment, typography, image treatment, and motion context.
- The generic renderer remains as the fallback for the HVAC templates until those variants receive their own deeper remodels.

### How to Test
- Run `npm run build`.
- Open `/hvac-demo-system/demo/redline-auto-works-a4n72`, `/hvac-demo-system/demo/sparkhome-cleaning-z5h90`, `/hvac-demo-system/demo/pawswell-veterinary-c7p18`, and `/hvac-demo-system/demo/harborpoint-clinic-m2d64`.
- Compare each against `/hvac-demo-system/demo/coolpro-air-x7k29`.

### Next Steps
- Remodel the HVAC variants with the same niche-specific standard so emergency repair, premium residential, installation, maintenance, and commercial HVAC no longer share the same macro layout.

## 2026-05-19 - HVAC Variant Remodel Pass

### Completed
- Split the five HVAC template directions away from the shared generic renderer.
- Added distinct compositions for emergency repair, premium residential comfort, AC installation/replacement, maintenance plans, and commercial HVAC.
- Gave each HVAC direction a different hero structure, CTA rhythm, proof treatment, services layout, process layout, and final offer band.

### Files Changed
- `src/features/demo-pages/niches/hvac/HvacDemoPage.tsx`
- `src/features/demo-pages/DemoPage.tsx`
- `docs/dev-notes.md`

### Decisions Made
- The generic demo renderer is now only a fallback. Live HVAC and adjacent-niche demos should use niche-specific compositions when visual sameness becomes visible.
- HVAC sub-niches are treated as separate sales experiences: urgent dispatch, homeowner comfort, replacement estimate, recurring maintenance, and facility operations.

### How to Test
- Run `npm run build`.
- Open the five HVAC demo routes from CoolPro Air & Heating through MetroClimate Solutions and confirm their macro layouts are no longer identical.

### Next Steps
- Continue visual QA and tune any route that still feels too close in typography, section density, or image treatment.

## 2026-05-19 - Photo And Doodle Detail Pass

### Completed
- Replaced the repeated HVAC hero image with separate HVAC photos for emergency repair, residential comfort, AC installation, maintenance, and commercial HVAC.
- Added a reusable `DoodlePattern` component for light niche-specific background marks.
- Added HVAC icons, automotive wrenches/gauges, cleaning bubbles, veterinary paws/medical marks, and healthcare pill/stethoscope marks to the hero areas.

### Files Changed
- `public/hvac-emergency-repair.jpg`
- `public/hvac-residential-comfort.jpg`
- `public/hvac-ac-installation.jpg`
- `public/hvac-maintenance-plan.jpg`
- `public/hvac-commercial-units.jpg`
- `src/components/site/DoodlePattern.tsx`
- `src/data/demoTemplates.ts`
- `src/features/demo-pages/niches/hvac/HvacDemoPage.tsx`
- `src/features/demo-pages/niches/automotive/AutomotiveDemoPage.tsx`
- `src/features/demo-pages/niches/cleaning/CleaningDemoPage.tsx`
- `src/features/demo-pages/niches/veterinary/VeterinaryDemoPage.tsx`
- `src/features/demo-pages/niches/healthcare/HealthcareDemoPage.tsx`
- `docs/dev-notes.md`

### Decisions Made
- Doodles stay decorative, low-opacity, and behind content so they add niche personality without competing with CTAs or readability.
- HVAC variants use separate local image files instead of reusing the same condenser photo.

### How to Test
- Run `npm run build`.
- Open each demo route and confirm the hero image and decorative doodle set match the niche.

### Next Steps
- If a route still feels bland, tune its second and third sections with more niche-specific micro-interactions or visual dividers.

## 2026-05-19 - Doodle Density Tuning

### Completed
- Increased the doodle pattern from sparse accent marks to a denser background texture.
- Reduced doodle opacity and stroke weight so the pattern covers more of the background without competing with headlines, CTAs, photos, or cards.

### Files Changed
- `src/components/site/DoodlePattern.tsx`
- `docs/dev-notes.md`

### How to Test
- Run `npm run build`.
- Open a light route and a dark route to confirm the doodles feel present but not loud.

## 2026-05-19 - Niche Detail Strip Pass

### Completed
- Added a reusable niche detail strip so the visual language continues below the hero instead of stopping at the background doodles.
- Added HVAC airflow/service dividers, automotive repair-flow labels, cleaning package details, veterinary care labels, and healthcare intake labels.
- Increased doodle visibility only on darker hero treatments where the previous texture was too hidden.

### Files Changed
- `src/components/site/NicheDetailStrip.tsx`
- `src/features/demo-pages/niches/hvac/HvacDemoPage.tsx`
- `src/features/demo-pages/niches/automotive/AutomotiveDemoPage.tsx`
- `src/features/demo-pages/niches/cleaning/CleaningDemoPage.tsx`
- `src/features/demo-pages/niches/veterinary/VeterinaryDemoPage.tsx`
- `src/features/demo-pages/niches/healthcare/HealthcareDemoPage.tsx`
- `docs/dev-notes.md`

### How to Test
- Run `npm run build`.
- Open one dark HVAC route, one light service route, and one mobile route to confirm the strips wrap cleanly and do not create horizontal overflow.

## 2026-05-19 - Body Structure Variation Pass

### Completed
- Replaced the repeated HVAC lower-page rhythm with variant-owned body modules: emergency triage/timeline, residential room story/consultation path, installation quote matrix/decision rail, maintenance membership/calendar, and commercial operations/ledger.
- Added extra middle-section variation for automotive, cleaning, veterinary, and healthcare demos so they do not all move from proof strip into the same card-grid pattern.
- Tightened the GSAP hero-photo animation hook so pages without the old generic hero marker do not need that marker to animate.

### Files Changed
- `src/features/demo-pages/niches/hvac/HvacDemoPage.tsx`
- `src/features/demo-pages/niches/automotive/AutomotiveDemoPage.tsx`
- `src/features/demo-pages/niches/cleaning/CleaningDemoPage.tsx`
- `src/features/demo-pages/niches/veterinary/VeterinaryDemoPage.tsx`
- `src/features/demo-pages/niches/healthcare/HealthcareDemoPage.tsx`
- `src/features/demo-pages/useHvacDemoAnimations.ts`
- `docs/dev-notes.md`

### How to Test
- Run `npm run build`.
- Open the HVAC routes from CoolPro through MetroClimate and compare the body sections below the hero.
- Check one desktop route and one mobile route for horizontal overflow.

## 2026-05-19 - Proof And CTA Differentiation Pass

### Completed
- Rehosted the local Vite server on `127.0.0.1:5173` after the body-structure changes so fresh browser checks reflect the current files.
- Replaced the repeated HVAC proof strip with variant-specific proof sections for emergency, residential, installation, maintenance, and commercial demos.
- Reworked the HVAC final sales-offer layouts and CTA labels so each variant closes differently.
- Updated adjacent-niche final CTA labels to match the niche instead of repeating `Start From This Demo`.

### Files Changed
- `src/features/demo-pages/niches/hvac/HvacDemoPage.tsx`
- `src/features/demo-pages/niches/automotive/AutomotiveDemoPage.tsx`
- `src/features/demo-pages/niches/cleaning/CleaningDemoPage.tsx`
- `src/features/demo-pages/niches/veterinary/VeterinaryDemoPage.tsx`
- `src/features/demo-pages/niches/healthcare/HealthcareDemoPage.tsx`
- `docs/dev-notes.md`

### How to Test
- Run `npm run build`.
- Open the live demo index at `http://127.0.0.1:5173/hvac-demo-system/`.
- Compare final CTAs and proof sections across the HVAC routes; they should no longer share the same shape.

## 2026-05-19 - Lower-Section Uniqueness Rules

### Completed
- Added permanent rules that sibling templates cannot share the same lower-page skeleton.
- Updated HVAC section order so the templates no longer all follow hero, proof, divider, body, process, final CTA.
- Updated adjacent-niche section order so auto, cleaning, veterinary, and healthcare no longer all use proof, divider, custom module, services, specialty, process, final CTA.
- Removed the universal divider from cleaning, veterinary, healthcare, and most HVAC variants; it now appears only where it supports the specific layout.

### Files Changed
- `AGENTS.md`
- `DESIGN.md`
- `docs/architecture.md`
- `src/features/demo-pages/niches/hvac/HvacDemoPage.tsx`
- `src/features/demo-pages/niches/automotive/AutomotiveDemoPage.tsx`
- `src/features/demo-pages/niches/cleaning/CleaningDemoPage.tsx`
- `src/features/demo-pages/niches/veterinary/VeterinaryDemoPage.tsx`
- `src/features/demo-pages/niches/healthcare/HealthcareDemoPage.tsx`
- `docs/dev-notes.md`

### Decisions Made
- Body architecture is now a required variation point, not a reusable default.
- Proof placement, divider usage, service module shape, process module shape, CTA layout, section order, and section count are explicit variation controls for future demo production.

### How to Test
- Run `npm run build`.
- Open all demo routes and compare the first six sections after the hero.
- Confirm each route has a different section sequence and no horizontal overflow on desktop or mobile.

## 2026-05-19 - Auto Hero Scroll Tear Fix

### Completed
- Fixed the automotive hero background seam that appeared while scrolling.
- Replaced the clipped right-side image panel with a full-bleed background image and layered dark gradients.
- Verified the hero image covers the full viewport width before and during GSAP scroll movement.

### Files Changed
- `src/features/demo-pages/niches/automotive/AutomotiveDemoPage.tsx`
- `docs/dev-notes.md`

### How to Test
- Run `npm run build`.
- Open `/hvac-demo-system/demo/redline-auto-works-a4n72`.
- Scroll through the hero and confirm no vertical tear appears near the center of the viewport.

## 2026-05-19 - Alignment QA Pass

### Completed
- Audited the index plus all nine demo routes at desktop, tablet, and mobile viewport sizes.
- Fixed a mobile commercial HVAC hero alignment issue where the long uppercase headline widened the grid past the visible mobile content area.
- Added width and `min-w-0` guards to the commercial hero grid and shared HVAC header so long labels stay inside the mobile content column.

### Files Changed
- `src/features/demo-pages/niches/hvac/HvacDemoPage.tsx`
- `docs/dev-notes.md`

### How to Test
- Run `npm run build`.
- Open `http://127.0.0.1:5173/hvac-demo-system/`.
- Check the index and all demo routes on desktop, tablet, and mobile widths; confirm there is no horizontal overflow, offscreen content, clipped text, broken images, or tiny tap targets.

## 2026-05-19 - Sales Showroom Hub

### Completed
- Replaced the simple index with a sales-ready showroom for GEMFIELD CONSULTING demo previews.
- Added offer framing, presentation steps, showroom metrics, niche filters, demo cards, owner talk tracks, and public-safety reminders.
- Moved showroom-specific sales copy into reusable data so future demo routes can be added without hardcoding the whole index.
- Converted showroom CTAs to accessible styled links instead of nested anchor/button markup.

### Files Changed
- `src/App.tsx`
- `src/data/showroom.ts`
- `src/features/showroom/ShowroomPage.tsx`
- `docs/sales-presentation-flow.md`
- `docs/dev-notes.md`

### Decisions Made
- The homepage is now the sales hub for selecting demos, not a basic template list.
- Niche filtering stays client-side because this is a static GitHub Pages app.
- Public-safety language stays visible in the showroom so demos remain previews, not claim-filled finished sites.

### How to Test
- Run `npm run build`.
- Open `http://127.0.0.1:5173/hvac-demo-system/`.
- Check desktop and mobile for overflow, clipped text, broken images, and small tap targets.
- Use the niche filters and confirm the HVAC filter shows the five HVAC demo cards.

## 2026-05-19 - GitHub Pages Readiness

### Completed
- Added a post-build script that copies `dist/index.html` to `dist/404.html` so direct demo URLs can load through GitHub Pages.
- Added `.nojekyll` creation during the post-build step so Vite assets are served normally.
- Added `public/robots.txt` to discourage crawling while the demos are public previews.
- Documented the expected GitHub Pages URL and deployment artifacts in the README and production SOP.

### Files Changed
- `package.json`
- `scripts/prepare-github-pages.mjs`
- `public/robots.txt`
- `README.md`
- `docs/demo-production-sop.md`
- `docs/dev-notes.md`

### Decisions Made
- Keep previews publicly reachable but intentionally crawler-hostile with both `noindex,nofollow` and `robots.txt`.
- Generate the GitHub Pages fallback automatically on every build so the deploy step cannot forget it.

### How to Test
- Run `npm run build`.
- Confirm `dist/index.html`, `dist/404.html`, `dist/.nojekyll`, and `dist/robots.txt` exist.
- Confirm `dist/index.html` and `dist/404.html` both include `noindex,nofollow` and `/hvac-demo-system/assets/...` paths.

## 2026-05-19 - Pre-Publish Packaging

### Completed
- Confirmed the repo remote is `https://github.com/pllxrgn-ui/hvac-demo-system.git`.
- Confirmed the current local branch is `master`.
- Added a GitHub Actions Pages workflow for repeatable deployment after approved pushes.
- Added a deployment checklist covering preferred GitHub Actions publishing, manual `gh-pages` fallback, pre-publish checks, and post-publish smoke tests.

### Files Changed
- `.github/workflows/pages.yml`
- `docs/deployment.md`
- `README.md`
- `docs/demo-production-sop.md`
- `docs/dev-notes.md`

### Decisions Made
- GitHub Actions Pages is the preferred publish path.
- `npm run deploy` remains available as a manual fallback only.
- No push or deployment was performed in this session.

### How to Test
- Run `npm run build`.
- Review `.github/workflows/pages.yml` before pushing.
- After GitHub Pages is configured to use GitHub Actions, push approved changes to `master` and smoke-test the public showroom plus one direct demo route.

## 2026-05-19 - Showroom Card Alignment Fix

### Completed
- Fixed uneven demo-card CTA alignment in the showroom library.
- Made showroom cards full-height within their grid row.
- Pinned the quick-action tags and `Open Live Demo` CTA to the bottom of each card so buttons align across each row even when sales copy length differs.

### Files Changed
- `src/features/showroom/ShowroomPage.tsx`
- `docs/dev-notes.md`

### How to Test
- Run `npm run build`.
- Open `http://127.0.0.1:5173/hvac-demo-system/`.
- Scroll to the demo library and confirm the first row of cards has matching card bottoms and CTA button positions.
- Check mobile for horizontal overflow or clipped text.

## 2026-05-19 - Hero Tear And Clinic Heading Fix

### Completed
- Removed the hard right-half image split from the AC installation hero so GSAP scroll motion cannot reveal a vertical seam.
- Added width and `min-w-0` guards to the installation hero grid, text column, and checklist card.
- Reworded and resized the healthcare patient-routing heading so it wraps intentionally instead of breaking around a hyphenated phrase.

### Files Changed
- `src/features/demo-pages/niches/hvac/HvacDemoPage.tsx`
- `src/features/demo-pages/niches/healthcare/HealthcareDemoPage.tsx`
- `docs/dev-notes.md`

### How to Test
- Run `npm run build`.
- Open `/hvac-demo-system/demo/bluepeak-mechanical-r8m41` and scroll the hero on desktop and mobile; confirm no vertical tear appears near the image/card boundary.
- Open `/hvac-demo-system/demo/harborpoint-clinic-m2d64` and confirm the patient-routing heading wraps cleanly.

## 2026-05-19 - Public Visual QA Polish Pass

### Completed
- Ran a public visual audit across the showroom and all nine demo routes at desktop and mobile sizes.
- Tightened GSAP ScrollTrigger reveal timing so content is less likely to appear washed out during ordinary mobile scrolling.
- Reworked the automotive estimate pathway section to reduce lower-page dead space and make mobile scroll states feel intentional.
- Added stronger visual weight to the healthcare hero with a dark clinical panel, safer trust chips, and a more substantial appointment-routing composition.

### Files Changed
- `src/features/demo-pages/useHvacDemoAnimations.ts`
- `src/features/demo-pages/niches/automotive/AutomotiveDemoPage.tsx`
- `src/features/demo-pages/niches/healthcare/HealthcareDemoPage.tsx`
- `docs/dev-notes.md`

### How to Test
- Run `npm run build`.
- Open `/hvac-demo-system/demo/redline-auto-works-a4n72` on mobile and scroll into the lower estimate pathway.
- Open `/hvac-demo-system/demo/harborpoint-clinic-m2d64` on desktop and confirm the hero has enough weight without fake medical claims.
- Re-run the desktop/mobile visual audit and confirm there is no horizontal overflow or broken image output.

## 2026-05-19 - Sales Showroom Upgrade

### Completed
- Added an owner-fit selector so sales calls can start from the owner's pain instead of browsing every demo.
- Added readiness and owner-info-needed labels to demo cards.
- Added reusable showroom data for owner fit, readiness next steps, and production checklist items.
- Added a production checklist section to keep future demo batches consistent, public-safe, and visually QA'd.

### Files Changed
- `src/data/showroom.ts`
- `src/features/showroom/ShowroomPage.tsx`
- `docs/dev-notes.md`

### How to Test
- Run `npm run build`.
- Open `/hvac-demo-system/` on desktop and mobile.
- Confirm the owner-fit cards link to the correct demo routes.
- Use the niche filters and confirm demo cards still align and show readiness plus owner-info-needed details.

## 2026-05-19 - Final Mobile Hero And Route QA Pass

### Completed
- Reordered the residential comfort and veterinary hero sections on mobile so the headline, value copy, and CTAs appear before the decorative image panel.
- Reduced those mobile hero image panels from oversized first-viewport blocks while preserving the desktop split layout.
- Re-ran desktop and mobile route QA across the showroom and all nine demo pages.
- Confirmed the final audit had no horizontal overflow, broken images, console errors, mojibake, missing `noindex`, or offscreen text flags.

### Files Changed
- `src/features/demo-pages/niches/hvac/HvacDemoPage.tsx`
- `src/features/demo-pages/niches/veterinary/VeterinaryDemoPage.tsx`
- `docs/dev-notes.md`

### How to Test
- Run `npm run build`.
- Open `/hvac-demo-system/demo/summit-comfort-k4p82` on mobile and confirm the headline appears in the first viewport.
- Open `/hvac-demo-system/demo/pawswell-veterinary-c7p18` on mobile and confirm the care CTA appears before the photo panel.
- Open `/hvac-demo-system/` and confirm the showroom still links to all demo routes.
