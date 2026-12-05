# Portfolio Evolution CDN guide

## Release-pinned URLs

jsDelivr exposes files stored in a public Git repository at an exact tag. These are templates for the expected first tag. Availability depends on publication and must be verified after release.

| Asset | Release-pinned path | Media type |
| --- | --- | --- |
| SVG favicon | `https://cdn.jsdelivr.net/gh/brajesh31-dev/Portfolio-Evolution@v1.0.0/public/favicon.svg` | `image/svg+xml` |
| SVG banner | `https://cdn.jsdelivr.net/gh/brajesh31-dev/Portfolio-Evolution@v1.0.0/public/banner.svg` | `image/svg+xml` |

The website uses its local Pages assets. Vite bundles JavaScript and CSS into hashed output inside `dist`, which is not tracked in Git. The generated bundles are distributed via the website ZIP release artifact. The public source SVG files are the initial CDN entries.

## Integration examples

Once the version is verified, an external page can load the matching banner.

```html
<img src="https://cdn.jsdelivr.net/gh/brajesh31-dev/Portfolio-Evolution@v1.0.0/public/banner.svg"
     width="1200" height="630" alt="Portfolio Evolution by Brajesh Kumar">
```

A CSS hero that already has nearby descriptive text can use the same graphic as a background.

```css
.portfolio-banner {
  background: #eae7e0 url("https://cdn.jsdelivr.net/gh/brajesh31-dev/Portfolio-Evolution@v1.0.0/public/banner.svg") center / contain no-repeat;
}
```

For an application that loads SVG at runtime, fetch the exact HTTPS URL, check the response status and content type and use a normal image element rather than injecting unexpected markup into the DOM.

## Integrity and caching

From the exact tag checkout, run `node scripts/check-cdn.mjs v1.0.0`. The script compares the response body to the matching local file byte-for-byte and verifies SVG content type. Release archive integrity is checked separately with its own SHA-256 manifest.

Publish changed assets under a new tag. Use a local or Pages copy as a fallback if a third-party CDN request fails. Keep the public portrait and project images out of the CDN validation set until their redistribution scope is confirmed.

## Troubleshooting and related links

An HTTP 404 can indicate an unpublished tag or a path case mismatch. An HTTP 200 with unexpected data still fails verification. Compare response content type and bytes before documenting delivery. See [release steps](docs/deployment.md#publishing-an-exact-revision) and [jsDelivr documentation](https://www.jsdelivr.com/?docs=gh).
