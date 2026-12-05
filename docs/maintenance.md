# Portfolio maintenance and handoff

## Source-of-truth map

Start with [the architecture map](architecture.md#section-map) for rendered sections. [Identity evidence](identity.md) records public professional sources. [SEO](seo.md) documents duplication between source HTML and rendered copy. [Deployment](deployment.md) maps workflow ownership and exact-SHA gates.

Keep the main branch for the second-generation portfolio. Portfolio-Genesis is a separate repository and has separate contribution history. The original snapshot is local preservation evidence and should be handled as private data.

## Routine checks

| Trigger | Work |
| --- | --- |
| New public project | Confirm maintainer, description, source/demo links, thumbnail and rights |
| Mailbox or social change | Confirm via official presence and update active JSX, JSON-LD and README |
| Dependency advisory | Check lockfile, make scoped update, audit and rerun build/browser tests |
| Pages failure | Read failed step and validate the same SHA locally before pushing a correction |
| Release | Compare artifact checksums, verify tag target and CDN bytes |
| README status failure | Inspect the latest update run, then compare marked content to API results |
| SEO maintenance | Verify raw metadata, canonical, project path, social image and sitemap |

## Recovery boundaries

Keep original source and baseline checksums available for layout recovery. If the contact recipient changes, verify the new address against a public first-party source. If a release artifact changes, use a new patch version. Restore a known working site through a corrective commit and verify the live response after deployment.

## Outstanding dependencies

Inherited redistribution rights and restored GitHub account access are required before remote publication. Verified formal education and a current public resume remain unavailable from the inspected sources. The homepage uses the verified professional site and GitHub profile for more detail.
