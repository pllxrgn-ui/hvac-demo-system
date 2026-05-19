# HVAC Demo System

Mass-production workspace for premium local-service demo websites by GEMFIELD CONSULTING.

## Commands

- `npm run dev` - start local development
- `npm run build` - type-check and build static output, then prepare GitHub Pages fallback files
- `npm run preview` - preview the production build locally
- `npm run deploy` - manual fallback that publishes `dist` to the `gh-pages` branch

## GitHub Pages

The Vite base path is `/hvac-demo-system/`, so the expected temporary public URL is:

`https://pllxrgn-ui.github.io/hvac-demo-system/`

The build creates:

- `dist/index.html` for the showroom.
- `dist/404.html` as the GitHub Pages fallback so direct demo URLs such as `/hvac-demo-system/demo/coolpro-air-x7k29` can load the React app.
- `dist/.nojekyll` so GitHub Pages serves Vite assets normally.
- `dist/robots.txt` to discourage crawling while demos are used as previews.

Preferred deploy path: push approved changes to `master` and use the `Deploy GitHub Pages`
workflow. See `docs/deployment.md` for the full checklist.

## Demo Strategy

One codebase renders many live demo pages from structured business data. Public demos should be treated as previews, not final client websites.

## Safety

- Do not publish private lead notes, internal pricing, owner contact notes, or sensitive audit details.
- Use sample businesses until real lead details are verified.
- Keep public demo pages `noindex,nofollow`.
- Keep `robots.txt` disallowing all crawlers while demo links are used for outreach previews.
- Do not invent licenses, ratings, awards, years in business, reviews, financing, or warranties.
