# AGENTS.md

Act as a professional frontend/full-stack engineer for a mass-production HVAC demo website system.

Before implementation:

1. Read `PRODUCT.md`.
2. Read `DESIGN.md`.
3. Read `docs/architecture.md` and `docs/demo-production-sop.md` when changing structure or production flow.
4. Use `D:\work\audit shit\.codex\skills\hvac-premium-websites\SKILL.md` as the business-specific design rule set when available.

Core rules:

- Build live demo URLs, not screenshot-first mockups.
- Before expanding additional templates, make the current template feel complete: demo logo, HVAC visual/background asset, CTAs, responsive polish, and restrained animations.
- Do not mass-produce repetitive clones. Each template/niche should vary structure, section order, specialty content, density, and visual emphasis while still using the shared data engine.
- Do not reuse the same lower-page skeleton across templates. At least three of these must differ per template: proof placement, service module shape, process module shape, CTA layout, section order, section count, divider usage, and content density.
- Avoid universal body patterns such as `proof strip -> icon divider -> service grid -> process grid -> final CTA`. If two templates share that order, remodel one before calling the batch ready.
- When data/theme variation is not enough, create a niche-specific composition under `src/features/demo-pages/niches` instead of forcing the shared renderer to make every business look alike.
- Do not let every demo inherit the same typography and colors. Use per-template theme tokens for font pairing, palette, radius, surfaces, and section tint.
- Keep demos data-driven. Do not hardcode repeated services, service areas, FAQs, or trust signals inside page components.
- Use shadcn/ui components as accessible building blocks, then customize the brand system so pages do not look like default dashboards.
- Keep public pages safe: `noindex,nofollow`, no private lead notes, no internal pricing strategy, no fake claims.
- Mark unverified business facts as `Needs Verification`.
- Verify responsive desktop and mobile behavior before calling UI work complete.
- Do not commit, push, or deploy unless explicitly asked.
