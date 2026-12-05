# Browser performance and asset loading

## Baseline measurements

The local Vite production build reported approximately 354 kB of JavaScript and 23 kB of CSS before HTTP compression, with about 111 kB and 5 kB gzip sizes respectively. The report describes emitted bundles. Browser transfer sizes and caching depend on the deployment.

The homepage loads one application bundle. The profile image is local and eagerly requested. Project thumbnails are served from GitHub Pages and lazy-loaded by the browser. The full-page documentation screenshots are outside the build output. Google Fonts supplies the original type families.

## Reproduce a measurement

1. Run `npm ci`, `npm run build` and `npm run preview`.
2. Open the printed URL at the project path.
3. Open the Network panel, disable cache and reload. Record document, JavaScript, CSS, font and image transfers separately.
4. Compare a cold reload with a repeat navigation. Record the Vite build report, browser version, viewport, connection profile and timestamp.
5. Repeat on the live site after deployment. Note any asset cache headers, remote font errors and differences between local and HTTP delivery.

## Resource tradeoffs

| Resource | Role | Maintenance check |
| --- | --- | --- |
| Browser JS | React, animation, icons and page behavior | Compare build report after dependency changes |
| Tailwind output | Existing typography, layout and focus styles | Keep the content scan pointed at JSX and index HTML |
| Profile JPEG | Above-the-fold identity | Preserve square dimensions and suitable compression |
| Project PNG files | Visual evidence of demo UI | Capture at consistent dimensions and keep lazy loading |
| Google Fonts CSS | Anton, Inter and Playfair Display | Check fallback readability when offline |
| Social PNG | Share card for crawlers | Keep absolute URL and media type valid |

## Interpret differences

App measurements vary as content and dependencies change. A browser trace can show when main-thread work delays a visible update or when third-party font CSS affects initial paint. Compare equivalent network, cache and viewport conditions. Validate contrast and legibility before changing typography settings for performance.
