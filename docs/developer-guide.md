# Development and validation

## Prerequisites

Use Node.js 24 and npm. Use Git if contributing changes or reproducing a tagged tree. Playwright downloads Chromium for the CI browser tests; an installed Edge can be selected locally with `BROWSER_CHANNEL=msedge`.

In PowerShell where installers have not refreshed PATH, prepend the verified Node installation directory to the current session, or invoke npm using its full path. Use `npm.cmd` when PowerShell restricts script launchers.

## Install and start

Run `npm ci` from the directory containing `package-lock.json`. This resolves the exact locked tree. Run `npm run dev` and open `/Portfolio-Evolution/` on the URL printed by Vite. Run `npm run build` before testing static output. `npm run preview` serves `dist` locally for a manual check.

An alternative host can supply `PORTFOLIO_BASE=/` at build time. If hosting on a different production origin also update the absolute canonical, social assets, sitemap, 404 link and validation assumptions.

## Edit a section

Find the component in the [architecture map](architecture.md#section-map). Update content inside the existing tags and classes. In the project array, add a descriptive summary, verified source and demo, unique ID and local screenshot. The project asset lives in `public/projects` and is resolved at render time against the configured base.

Before changing the image layout, capture the same viewport and location on both builds. Keep the hero sizing, portrait crop and badge readable at the narrowest supported width.

## Verify changes

| Command | Result |
| --- | --- |
| `npm run lint -- --deny-warnings` | Oxlint checks JSX and JavaScript |
| `npm audit --audit-level=moderate` | npm dependency advisory check |
| `npm run build` | Generates the static Pages directory |
| `node scripts/validate.mjs` | Checks source/build branding and actual built SEO |
| `node scripts/audit-docs.mjs` | Prints per-file counts and validates local links |
| `node scripts/browser-test.mjs` | Exercises seven widths, images, form UI and axe checks |

If Chromium is absent, run `npx playwright install chromium` before the browser test. The browser check starts its own Vite preview on port 4199. Stop any existing service on that port before running it.

## Diagnose failures

| Symptom | First diagnostic | Correction |
| --- | --- | --- |
| Blank page in development | Browser console and Vite terminal | Verify Node and the base path, then run `npm ci` |
| Broken profile image | Network tab response and decoded dimensions | Verify file name and `BASE_URL` |
| Animation never starts | Scroll the section into view with developer tools closed | Confirm intersection threshold and lack of a runtime error |
| Contact form shows no draft | Check registered mail app and form validity | Use the displayed direct address |
| Preview differs from dev | Rebuild and reload `dist` | Check cached output, base path and current lockfile |
| Font blocked by network | Inspect failed CSS request | Verify existing fallback renders legibly |

## Maintaining the repository

Keep edits focused and use one changed file per conventional commit when requested. Review each staged diff. Avoid generated Pages output, test profiles, backups and npm packages in source history. See [deployment](deployment.md) for production recovery and [security](security-privacy.md) for disclosure.
