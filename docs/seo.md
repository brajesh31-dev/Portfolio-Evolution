# Search and social presentation

## Contents

- [Identity and metadata](#identity-and-metadata)
- [Structured data](#structured-data)
- [Canonical URLs and crawlers](#canonical-urls-and-crawlers)
- [Search consoles](#search-consoles)
- [Verification and troubleshooting](#verification-and-troubleshooting)

## Identity and metadata

[index.html](../index.html) carries the metadata and a readable identity summary in the mount before JavaScript starts. The rendered hero repeats the name, aliases and profile link. [README](../README.md) links the public account and first generation.

| Identity | Location |
| --- | --- |
| Brajesh Kumar | Title, hero, profile schema, social preview and README |
| Brajesh | Given name and maintainer introduction |
| brajesh31 | Previous alias in homepage, metadata and schema |
| brajesh31-dev | Current profile link, headline metadata and schema |
| Portfolio Evolution | Title, banner, schema, README and human-readable attribution |

The canonical homepage carries `index, follow`. The description is unique to the project. Open Graph and X use the same public HTTPS PNG, but their tags can be read independently. The profile README provides the X handle in the creator tag. The share image is 1200 × 630 with descriptive alternative text.

## Structured data

The inline JSON-LD graph identifies a Person, WebSite, ProfilePage/WebPage and SoftwareSourceCode. Fragment identifiers are stable across asset revisions. The page's `mainEntity` resolves to the Person, and its `isPartOf` resolves to the WebSite. The code entry points to the GitHub repository, while the Person links to the official portfolio and first-party-linked profiles. Education and other unsupported qualifiers remain absent.

```mermaid
flowchart LR
  P[ProfilePage] -->|mainEntity| Person
  P -->|isPartOf| W[WebSite]
  W -->|publisher| Person
  S[SoftwareSourceCode] -->|maintainer| Person
```

## Canonical URLs and crawlers

The production canonical is the HTTPS project root with a trailing slash. The sitemap contains that root as its only URL because this application uses section anchors rather than independent content pages. A GitHub Pages project directory has no control over the host's root robots policy. The supplied project-level `robots.txt` points to the sitemap, and the intended custom 404 has `noindex`.

## Search consoles

After confirming the live site, add the canonical project URL as a URL-prefix property in Google Search Console. Use a verification method you control and submit the deployed `sitemap.xml`. Inspect the homepage URL to confirm the fetched response and selected canonical. In Bing Webmaster Tools, add the site or import the verified property, submit the same sitemap, and inspect the homepage. Keep any verification files or tokens supplied by these services out of documentation examples. Indexing and ranking require separate observation.

## Verification and troubleshooting

Run `npm run build` followed by `node scripts/validate.mjs`. After Pages reports success, run `node scripts/validate.mjs --live`. The script checks the raw HTML identity block, title, robots directive, JSON-LD person links, asset locations and the sitemap. Review browser-rendered text and navigation separately.

A missing banner usually indicates an unpublished asset, a case mismatch, or an incorrect project prefix. A cached social card can retain a previously read image after deployment. Verify the image response and MIME type independently before requesting a refresh in the sharing platform. If search shows another canonical, first check the raw homepage, sitemap and redirects against the exact target URL.
