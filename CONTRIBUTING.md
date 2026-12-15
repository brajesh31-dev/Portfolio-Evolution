# Contributing to Portfolio Evolution

## Scope

Changes should preserve the supplied editorial design, section order and React/Vite/Tailwind implementation. The main reasons to edit the site are correcting public identity, maintaining projects, fixing verified browser issues and keeping deployment reproducible. Obtain permission for inherited source and assets before redistributing them.

## Select the right entry point

| Task | Start here |
| --- | --- |
| Update a project tile | Inspect the public demo, then edit its existing card in the Projects section. Keep the screenshot and link descriptive. |
| Investigate motion or a layout defect | Start at the reported viewport and compare with reduced motion on and off. Keep keyboard and touch behavior usable. |
| Investigate a failed README refresh | Read the Actions job and confirm whether a required API response failed, without disclosing token values. |
| Report a vulnerability | Follow the [private reporting policy](SECURITY.md), not a GitHub issue. |

## Local workflow

1. Install dependencies with `npm ci`. Open the base URL printed by `npm run dev`.
2. Find the active section in the [architecture guide](docs/architecture.md#section-map). Keep its stable anchor and preserve its motion and layout unless the issue requires a behavior change.
3. Check the direct GitHub repository and demo when revising a project. Use a genuine screenshot taken from that demo, with rights and content reviewed before distribution.
4. Run lint, dependency audit, build and the validation scripts in the [developer guide](docs/developer-guide.md#verify-changes).
5. Compare the included responsive screenshots if changing type, grid, navigation or the contact form.
6. Review staged changes for public identity correctness, accidental backups and private content.

## Commit and review

Use a conventional subject describing the behavior of the one changed file in the commit. Inspect `git status --short` and `git diff --cached` before each commit. Do not redate new work, copy commits from Portfolio-Genesis, move a public release tag or force-push. Follow repository policy for collaborators and existing workflow requirements.

For a bug report, include the affected section or URL, viewport, browser and observed behavior. For SEO issues include the raw response and canonical URL. For CI and deployment issues include the exact run and SHA.

## Change-specific checks

| Change | Review |
| --- | --- |
| Hero or biography | Rendered name, aliases, professional title, portrait and copy in HTML |
| Project link | Repository and demo both resolve, asset path works at Pages base |
| Contact | Accessible field names, email encoding, direct address and privacy text |
| Styles | Narrow phone and tablet overflow, contrast, focus and responsive interaction |
| SEO | Title, canonical, social PNG, JSON-LD and sitemap in built and live response |
| Workflow | Least privilege, exact commit, expected outputs and recovery procedure |

## A useful review handoff

Give the reviewer the exact commit and the commands you ran. For a UI change, attach before and after images at the same viewport and note what stayed unchanged. For deployment, link the built revision and describe the expected live response. For a dependency change, distinguish an actual advisory from a routine version proposal and note any peer changes. Flag gaps rather than substituting a screenshot for a failing or unrun test.

## Disclosure and support

Report sensitive findings through the professional mailbox from the [identity guide](docs/identity.md). Use the repository issue form for non-sensitive bugs, feature requests, documentation issues, accessibility, deployment and CDN problems.
