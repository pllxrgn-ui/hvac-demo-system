# Demo Production SOP

## Workflow

1. Add or select a business record.
2. Choose one of the HVAC template directions.
3. Confirm public-safe business details.
4. Confirm the selected template has a distinct structure, not only different copy.
5. Leave uncertain details as `Needs Verification`.
6. Generate or review the live demo route.
7. QA desktop and mobile.
8. Build static output with `npm run build`.
9. Publish to GitHub Pages only when approved.
10. Send the live demo/proposal link to the owner.
11. Archive stale demos after the campaign.

## GitHub Pages Build Checks

After `npm run build`, confirm:

- `dist/index.html` exists for the showroom.
- `dist/404.html` exists as the direct-route fallback for demo URLs.
- `dist/.nojekyll` exists so Vite assets are served normally.
- `dist/robots.txt` disallows crawling.
- Built HTML still includes `noindex,nofollow`.

## Publish Options

- Preferred: commit and push approved changes to `master`, then let the GitHub Actions Pages workflow deploy.
- Fallback: run `npm run deploy` to publish `dist` to the `gh-pages` branch when GitHub Actions Pages is not configured.

## Public Demo Rules

- Use unlisted/randomized slugs for real outreach.
- Include GEMFIELD CONSULTING preview branding.
- Keep demo previews `noindex,nofollow` and block crawlers with `robots.txt`.
- Keep private notes out of public pages.
- Do not publish fake reviews, fake licenses, fake years in business, or fake service claims.
