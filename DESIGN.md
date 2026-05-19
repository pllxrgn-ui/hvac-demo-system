# DESIGN

## Brand

Public brand: GEMFIELD CONSULTING.

## Direction

Premium HVAC local-service websites. The style should feel trustworthy, modern, and conversion-focused, not like a generic AI landing page or default SaaS dashboard.

## Visual Rules

- Strong hero with emergency and quote CTAs.
- Every demo needs a credible demo logo treatment and a realistic HVAC hero photo/background before more templates are produced.
- Different templates and niches must use different structures, not only swapped colors and copy. Vary section order, hero emphasis, specialty blocks, density, and sales angle.
- Lower sections must be visibly different even when the hero is hidden. Do not let every template share the same proof-strip, divider, service-grid, process-grid, and CTA sequence.
- Each template needs a distinct body architecture:
  - emergency pages can use triage boards, dispatch timelines, and urgent proof bands.
  - residential pages can use room stories, comfort journals, and consultation paths.
  - installation pages can use estimate matrices, option comparisons, and decision rails.
  - maintenance pages can use plan boards, seasonal calendars, and reminder flows.
  - commercial pages can use operations dashboards, ledgers, facility tables, and compliance bars.
- If a niche still reads as the same template, create a niche-owned composition instead of forcing the shared renderer to stretch. The hero skeleton, section modules, CTA language, card treatment, typography, image treatment, and motion style should all be allowed to differ.
- Different templates also need distinct typography and color systems. Each demo should define its own font pairing, page background, surface color, border color, radius, and muted text tone.
- Clear section hierarchy with generous but controlled spacing.
- Deep neutral base, clean white surfaces, strong action color, and restrained accent colors.
- Real or generated HVAC visuals when available; no fake owner/team/review claims.
- Cards only for repeated items such as services, process steps, FAQs, and template previews.
- Mobile-first CTA visibility.

## Motion

- Motion should clarify state and make the interface feel responsive.
- Use short transitions and respect `prefers-reduced-motion`.
- Each template needs a small motion pass: hero reveal, CTA hover response, and one restrained visual accent.
- Use GSAP ScrollTrigger for premium section reveals, staggered cards, and subtle hero-photo motion when the page needs to feel more polished.
- Avoid constant background motion or anything that slows the call/quote path.

## Anti-Slop Checks

- No purple gradient hero.
- No generic "boost your business" copy.
- No nested cards.
- No fake badges, reviews, licenses, or awards.
- No cramped mobile text.
- No repeated hardcoded demo content in components.
- No repeated lower-page sequence across sibling templates.
