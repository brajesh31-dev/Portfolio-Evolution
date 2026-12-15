# Security policy

## Reporting a vulnerability

Use the professional mailbox linked in the [identity guide](docs/identity.md)
to report security concerns privately. Do not file a public issue for a
vulnerability, suspected credential leak, or disclosure of a visitor's details.
Do not include working credentials, private emails, or personal data in the
report. Use the [issue form](.github/ISSUE_TEMPLATE/issue.yml) for ordinary
browser bugs, accessibility problems, or broken links.

A useful private report includes the affected URL or file, an exact commit or
date, the observed result, expected behavior, and impact. Sanitized screenshots
or workflow log excerpts are helpful. If a credential may have been exposed,
report its type and location, not its value.

## What this policy covers

Portfolio Evolution is a static site. The contact form hands a draft to the
visitor's email client and does not submit to a portfolio server. The main
boundaries are content and metadata, the contact draft, dependencies, and the
GitHub Actions build and Pages release path. See
[security and privacy](docs/security-privacy.md) for expected browser behavior
and external requests.

Maintainers review the current main branch and the currently deployed site.
Check `revision.txt` or a workflow's source commit when reporting a difference
between the repository and Pages.

## Verification and remediation

- Run the locked dependency audit and browser checks described in the
  [development guide](docs/developer-guide.md#verify-changes).
- Treat dependency audit results and secret-scan results independently; one
  passing result does not cover the other. Do not put real secrets into tests.
- Verify corrective changes on the same commit in CI and Pages before closing
  a deployment finding. The [deployment runbook](docs/deployment.md) describes
  the evidence and the rollback path.
- Preserve public tags. If a published artifact needs correction, release a
  new version after checking the affected artifact and its replacement.
