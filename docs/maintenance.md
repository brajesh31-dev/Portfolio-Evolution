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

## Motion dependency reviews

Treat dependency proposals for the intersection observer and animation library
as visible-behavior changes, even when no JSX changes. Compare the clean build
to the baseline on a narrow phone and desktop, with standard and reduced
motion. Verify that project cards start hidden offscreen and reveal when
scrolled into view, and that the contact form waits for the outgoing pane to
exit before displaying the incoming pane. Compare settled section geometry
and compressed JavaScript output as well as the audit result.

The routine Framer Motion 14 proposal was tested separately from the
compatible upgrades. The combined trial with the observer upgrade preserved
the tested transitions, but raised the compressed JavaScript bundle from
110.50 kB to 118.08 kB. Updating only the observer settled at 110.78 kB and
matched both motion modes at 375 px and 1440 px. The tested lockfile had no
npm advisories. Keep
the smaller motion runtime unless a documented fix or requirement justifies
that cost, and rerun the browser comparison when reconsidering it.

## Recovery boundaries

Keep original source and baseline checksums available for layout recovery. If the contact recipient changes, verify the new address against a public first-party source. If a release artifact changes, use a new patch version. Restore a known working site through a corrective commit and verify the live response after deployment.

## Outstanding dependencies

Inherited redistribution rights and restored GitHub account access are required before remote publication. Verified formal education and a current public resume remain unavailable from the inspected sources. The homepage uses the verified professional site and GitHub profile for more detail.
