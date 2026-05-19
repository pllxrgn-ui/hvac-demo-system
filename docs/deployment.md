# Deployment

## Target

- Repository: `https://github.com/pllxrgn-ui/hvac-demo-system`
- Public URL: `https://pllxrgn-ui.github.io/hvac-demo-system/`
- Host: GitHub Pages
- Static output: `dist`
- Vite base path: `/hvac-demo-system/`

## Preferred Publish Path

Use the GitHub Actions workflow in `.github/workflows/pages.yml`.

1. Confirm the local build passes:
   `npm run build`
2. Commit and push the approved changes to `master`.
3. In GitHub repository settings, set Pages source to GitHub Actions.
4. Let the `Deploy GitHub Pages` workflow run.
5. Open `https://pllxrgn-ui.github.io/hvac-demo-system/`.
6. Smoke-test the showroom and at least one direct demo route:
   `https://pllxrgn-ui.github.io/hvac-demo-system/demo/coolpro-air-x7k29`

## Manual Fallback

The repo also keeps the `gh-pages` package deploy command:

`npm run deploy`

Use this only if GitHub Actions Pages is not configured. It publishes the built `dist` folder to the `gh-pages` branch.

## Pre-Publish Checks

- `npm run build` passes.
- `dist/index.html` exists.
- `dist/404.html` exists for direct demo routes.
- `dist/.nojekyll` exists.
- `dist/robots.txt` disallows crawling.
- Built HTML includes `noindex,nofollow`.
- No private lead notes, internal pricing, real owner contact notes, or unverified real-business claims are present.

## Post-Publish Smoke Checks

- Showroom loads at `/hvac-demo-system/`.
- Niche filters work.
- A demo route loads directly after a fresh browser tab open.
- Browser console has no errors.
- Mobile viewport has no horizontal overflow.
