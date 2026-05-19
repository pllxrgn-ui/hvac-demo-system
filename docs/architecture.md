# Architecture

## Shape

This is a Vite + React + TypeScript static site built for GitHub Pages.

## Boundaries

- `src/data` stores sample businesses, services, templates, and reusable content.
- `src/components/ui` stores shadcn-style primitives.
- `src/components/site` stores reusable marketing layout components.
- `src/features/demo-pages` owns demo page rendering.
- `src/lib` stores small shared utilities.

## Template Variation

The shared engine should not produce repetitive clone pages. Template definitions control section order, hero layout, service framing, process framing, and a specialty block. Add new niches by extending structured template data before creating custom one-off page code.

When a niche still feels cloned after data/theme variation, split it into a niche-specific composition under `src/features/demo-pages/niches`. Keep shared business/template data, but let the niche own its hero architecture, section modules, CTA pattern, typography treatment, motion rhythm, and image treatment. The acceptance test is that the niche should still be recognizable if the business name and copy are removed.

For mass-produced demo batches, section order is part of the design system. Sibling templates should not share a repeated lower-page skeleton. Treat proof placement, divider usage, service module shape, process module shape, final CTA layout, and section count as variation points, not reusable defaults.

## Routing

The MVP uses client-side route detection from `window.location.pathname` so GitHub Pages can serve the static app. Demo URLs follow:

`/demo/:slug`

The Vite base path is `/hvac-demo-system/`.

## Public Safety

Every public demo page should include `noindex,nofollow` and avoid private lead data or unverified claims.
