# Documentation audit

## Scope

The audit covers the authored Markdown documents and user-facing source. Related topics share guides where their procedures overlap. The abbreviated documentation set falls short of the requested long-form depth for the README and major guides.

## Per-file evidence

Run `node scripts/audit-docs.mjs` from the repository root for exact heading counts, line counts and local link checks. The source files referenced from technical guides must exist, and internal Markdown links must resolve to existing headings.

| Document | Substantive coverage |
| --- | --- |
| [README](../README.md) | Identity, projects, screenshots, architecture map, validation and operations |
| [Changelog](../CHANGELOG.md) | Unreleased identity, website and distribution changes |
| [CDN](../CDN.md) | Pinned paths, integration, integrity and caching |
| [Documentation index](README.md) | Guides grouped by reader task |
| [Architecture](architecture.md) | Browser startup, component map, design, motion and assets |
| [Developer guide](developer-guide.md) | Prerequisites, setup, validation and failure modes |
| [Identity](identity.md) | Evidence sources, public claims and updates |
| [SEO](seo.md) | Canonical, schema, metadata, crawl and console setup |
| [Deployment](deployment.md) | Actions, Pages, release and recovery |
| [Security and privacy](security-privacy.md) | Contact data flow, dependencies, reporting and accessibility |
| [Contributing](../CONTRIBUTING.md) | Scoped changes, review and commit rules |
| [Performance](performance.md) | Measured bundle output and browser checks |
| [Maintenance](maintenance.md) | Ownership, repeat checks and recovery |
| [Preservation](preservation.md) | Baseline, licensing scope and historical evidence |

## Verification limits

The local script checks headings, fences and local references. All five published diagrams rendered in a separate local Mermaid browser audit. External links were sampled rather than exhaustively tested. First-party project demo responses were verified while creating screenshots. Pages, repository configuration, release and CDN claims remain conditional on public deployment and publication.


