# GitHub Pages and release runbook

## Contents

- [Repository and Pages setup](#repository-and-pages-setup)
- [Workflow gates](#workflow-gates)
- [Publishing an exact revision](#publishing-an-exact-revision)
- [README schedule](#readme-schedule)
- [Diagnosing and recovering](#diagnosing-and-recovering)

## Repository and Pages setup

The target remote is `https://github.com/brajesh31-dev/Portfolio-Evolution.git`. Verify the active account using `gh api user --jq .login` and verify ownership or maintainer permission before changing repository settings. Confirm redistribution rights for the source and assets before the first public push.

The expected default branch is `main`. Set the repository About URL to `https://brajesh31-dev.github.io/Portfolio-Evolution/`. Suggested topics include `brajesh`, `brajesh-kumar`, `brajesh31`, `brajesh31-dev`, `portfolio-evolution`, `developer-portfolio`, `react`, `vite`, `tailwindcss`, `github-pages` and `jsdelivr`. The upload-ready preview is [public/social-preview.png](../public/social-preview.png).

Select **GitHub Actions** in repository Settings → Pages → Build and deployment → Source. The deployment uploads `dist` from the clean build and writes the checked-out SHA to `revision.txt` for live verification. The remote configuration and workflow execution require a functioning account and write access.

## Workflow gates

| Workflow | Trigger | Evidence |
| --- | --- | --- |
| [CI](../.github/workflows/ci.yml) | Main push, PR or manual dispatch | Lint, dependency audit, build, identity/SEO, docs and browser checks |
| [Pages](../.github/workflows/deploy-pages.yml) | Main push or manual dispatch | Static artifact, Pages result and raw live validation |
| [Secret scan](../.github/workflows/security.yml) | Main push, PR or manual dispatch | Gitleaks history scan |
| [Release](../.github/workflows/release.yml) | Manual dispatch on main | CI, Pages and secret scan success at source SHA, archives, SHA-256 and CDN check |
| [CDN](../.github/workflows/cdn-check.yml) | Published release or manual dispatch | Exact tag, MIME type and byte comparison |
| [README](../.github/workflows/readme-update.yml) | Two schedules or manual dispatch | Changed status block only |

```mermaid
flowchart TD
  M[Push main] --> C[CI checks]
  M --> B[Pages build]
  B --> U[Upload dist]
  U --> P[Deploy Pages]
  P --> V[Verify live HTML and assets]
  C --> R[Release gate]
  V --> R
  R --> S[Archives and checksums]
  S --> D[Release and CDN verification]
```

## Publishing an exact revision

1. Confirm CI and Pages completed successfully for the intended SHA. Read the Pages verify job and confirm the public canonical response.
2. Verify the branch head, planned tag, archive scope, licensing and the current changelog. An existing tag requires a new version number.
3. Dispatch the release workflow on main with the new exact version. It requires all three workflow successes against the dispatch SHA.
4. Check source ZIP, source TAR.GZ, website ZIP and SHA-256 manifest. Download files before verifying the manifest locally.
5. Confirm the release points to the expected commit. Check the CDN step and run the standalone CDN workflow manually if the publication event originated from the workflow token.
6. Dispatch README refresh after recording the final CI, deployment, release and CDN results.

## README schedule

`30 3 * * *` and `30 15 * * *` are 9 AM and 9 PM IST. GitHub Actions may queue scheduled runs. The script reads repository stats, latest release and completed workflow runs, and updates the marked section only when values change. The refresher uses the workflow token to query only Portfolio-Evolution. The curated project table is not generated and does not depend on other repository API calls. The fixture test checks the change boundary, the missing-release case, and preservation of the previous status if GitHub rejects a required request. Each run is tied to its source SHA. GitHub's workflow token is used for the commit, which avoids a recursive normal push-triggered workflow.

## Diagnosing and recovering

| Failure | Verify | Recovery |
| --- | --- | --- |
| Missing Pages environment permissions | Deployment job and environment settings | Set the source to GitHub Actions and confirm Pages write and OIDC permissions |
| CSS or browser bundle returns 404 | Raw asset URL and Pages artifact contents | Rebuild with the project prefix and rerun deployment |
| Live test sees older HTML | Workflow deploy step output and HTTP response | Confirm propagation, then rerun the deployment on the intended revision |
| Release gate fails | Check CI/Pages against the precise dispatch SHA | Run missing checks against that revision |
| CDN step fails | Tag, file path, HTTP status and MIME | Retry propagation, then publish a patch for actual released-file changes |
| Account error from GitHub API | Current login and response code | Resolve the account or permission issue using GitHub's supported process |

For a faulty release, retain the public tag. Revert the defective change on main and deploy the resulting commit, then use a patch tag if published artifacts changed.


