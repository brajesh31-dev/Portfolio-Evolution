# Portfolio Evolution

![Portfolio Evolution by Brajesh Kumar](public/banner.svg)

Portfolio Evolution is the second-generation developer portfolio of **Brajesh Kumar**. I’m Brajesh, previously known online as **brajesh31** and now active as **brajesh31-dev**. I build AI-powered products, UI libraries and developer communities. Follow the [Brajesh Kumar GitHub profile](https://github.com/brajesh31-dev) or visit my [official portfolio](https://brajesh31.com/).

## Contents

- [Explore the portfolio](#explore-the-portfolio)
- [Selected projects](#selected-projects)
- [Run locally](#run-locally)
- [Source and design](#source-and-design)
- [Identity and contact](#identity-and-contact)
- [Operational status](#operational-status)
- [Deployment and releases](#deployment-and-releases)
- [Browser behavior](#browser-behavior)
- [Development reference](#development-reference)
- [Troubleshooting](#troubleshooting)
- [Frequently asked questions](#frequently-asked-questions)
- [Maintainer and license](#maintainer-and-license)

## Explore the portfolio

The homepage opens with a portrait and introduction, followed by a project grid, professional experience, technical skills, developer profile and contact. The desktop navigation links to page sections. On phones the header keeps the home and contact links and the sections follow in reading order.

The live deployment is [Portfolio Evolution on GitHub Pages](https://brajesh31-dev.github.io/Portfolio-Evolution/). The separately maintained [Portfolio-Genesis](https://github.com/brajesh31-dev/Portfolio-Genesis) is the first generation.

| Mobile | Tablet | Desktop |
| --- | --- | --- |
| [375 px](docs/screenshots/375.png) | [768 px](docs/screenshots/768.png) | [1440 px](docs/screenshots/1440.png) |

## Selected projects

| Project | Implementation | Evidence |
| --- | --- | --- |
| GitScope | Public GitHub profile search with JavaScript and Tailwind CSS | [Source](https://github.com/brajesh31-dev/GitScope) · [Demo](https://brajesh31-dev.github.io/GitScope/) |
| EduNexus | C++17 console and JavaScript roster demo | [Source](https://github.com/brajesh31-dev/EduNexus) · [Demo](https://brajesh31-dev.github.io/EduNexus/) |
| Taskora | Browser task list with local storage | [Source](https://github.com/brajesh31-dev/Taskora) · [Demo](https://brajesh31-dev.github.io/Taskora/) |
| Portfolio-Genesis | First-generation developer portfolio | [Source](https://github.com/brajesh31-dev/Portfolio-Genesis) · [Demo](https://brajesh31-dev.github.io/Portfolio-Genesis/) |

The project tiles use local screenshots captured from the public demos. The homepage has no live GitHub API dependency.

## Run locally

Use Node.js 24, npm and a modern browser. From the source directory, run:

```sh
npm ci
npm run dev
```

Open the project URL printed by Vite. To validate a production build, run:

```sh
npm run lint -- --deny-warnings
npm audit --audit-level=moderate
npm run build
node scripts/validate.mjs
node scripts/audit-docs.mjs
npx playwright install chromium
node scripts/browser-test.mjs
```

Use [the development guide](docs/developer-guide.md) for setup, common changes and browser diagnostics.

## Source and design

| File | Responsibility |
| --- | --- |
| [index.html](index.html) | Static identity, canonical metadata, social cards, JSON-LD and application mount |
| [src/main.jsx](src/main.jsx) | React entry point and global stylesheet import |
| [src/App.jsx](src/App.jsx) | Section order and Lenis lifetime |
| [src/components/Navbar.jsx](src/components/Navbar.jsx) | Sticky section navigation |
| [src/sections/Experience.jsx](src/sections/Experience.jsx) | Curated projects and inline source/demo links |
| [src/sections/FullExperience.jsx](src/sections/FullExperience.jsx) | Professional roles and open-source experience |
| [src/sections/Contact.jsx](src/sections/Contact.jsx) | Animated inquiry form and professional links |
| [tailwind.config.js](tailwind.config.js) | Fonts, palette and animation utilities |
| [vite.config.js](vite.config.js) | React transform and Pages asset prefix |

The warm paper background, terracotta accents, oversized display type, circular portrait, editorial grid and section reveal animations come from the supplied implementation. See [the architecture guide](docs/architecture.md) for rendering and breakpoints.

## Identity and contact

The [public profile README](https://github.com/brajesh31-dev/brajesh31-dev) establishes the current account and public social links. The official portfolio corroborates professional roles and publishes the email used by the contact form.

The form prepares an email draft with the supplied name, email and message. The visitor sends the draft from their own email application. This site has no submission backend, form database or analytics integration. The [security and privacy guide](docs/security-privacy.md) explains the trust boundary and external requests.

## Operational status

<!-- status:start -->
- GitHub repository stars 0, forks 0
- Release pending
- CI and documentation [success](https://github.com/brajesh31-dev/Portfolio-Evolution/actions/runs/49604922418) for `ceb22421825e`
- Pages [success](https://github.com/brajesh31-dev/Portfolio-Evolution/actions/runs/49604922385) for `ceb22421825e`
- CDN pending
<!-- status:end -->

The workflow refreshes this block at 9 AM and 9 PM IST or on manual dispatch. Each workflow result identifies its source commit. The project table above is maintained separately, so external project API outages cannot block this refresh.

## Deployment and releases

The [deployment runbook](docs/deployment.md) covers Pages configuration, validation, release artifacts and rollback. The production build targets the project path and deploys only the generated website. The [SEO guide](docs/seo.md) explains canonical URLs, social sharing and crawl verification. The [CDN guide](CDN.md) covers version-pinned distribution and byte verification.

## Browser behavior

### Layout at common viewport widths

| Width | What to inspect |
| --- | --- |
| 320 px | The display title fits, the portrait stays within its column and the form fields fit the viewport. |
| 375 px | Header actions remain visible and the stacked project cards preserve readable link labels. |
| 425 px | Hero and project spacing remain consistent with the small-screen layout. |
| 768 px | The original tablet transitions become active and the portrait badge stays inside the viewport. |
| 1024 px | The hero and four-project grid adopt their desktop layout. |
| 1440 px | The 1400 px main shell is centered with its editorial borders. |
| 1920 px | The maximum content width keeps the grid from stretching across the screen. |

The [screenshots directory](docs/screenshots) contains a full-page capture at each width. Each capture was taken after scrolling through the six sections to trigger their entrance animation. Browser validation measures the physical document width at every viewport and decodes rendered images.

### Color and typography

| Role | Implementation |
| --- | --- |
| Page background | Warm paper token in Tailwind |
| Primary type | Near-black foreground token |
| Terracotta surfaces | Original accent used for the portrait background and decoration |
| Terracotta text | Darker member of the accent palette for readable foreground contrast |
| Display heading | Anton with a responsive clamp |
| Editorial headings | Playfair Display with a serif fallback |
| Body and navigation | Inter with a sans-serif fallback |

The darker foreground and narrower title clamp were chosen after automated contrast and overflow checks. The original animation still reveals sections during scrolling. When the operating system requests reduced motion, the application disables the Lenis instance and the badge spin, and Framer Motion applies its reduced-motion behavior.

### Navigation and contact

The header includes links to the hero, projects, experience, expertise and contact. The desktop section links become visible at the original medium breakpoint. Section IDs are stable URLs that can be copied directly, for example `#projects` or `#contact`.

1. Open the Contact section and choose **Get In Touch**.
2. Fill in a name, reply email and short project description.
3. Choose **Open email draft**.
4. Review and send from your email application. If the browser has no registered mail handler, use the displayed address directly.

The form can be closed with its named button. Form text remains in the open page's React state, and the encoded draft uses a fixed recipient and subject.

### When JavaScript is unavailable

The initial HTML contains an identity summary and links to the GitHub and official portfolio pages. React replaces that summary with the complete interactive layout when the browser executes the bundle. This also gives raw-HTML crawlers a name, description and public profile link ahead of rendering.

## Development reference

### One section change

Find the relevant component in [the architecture guide](docs/architecture.md#section-map), then edit its content in place. For example, to refresh a GitScope project screenshot, capture the public demo at 720 × 720, review its content, replace [the local capture](public/projects/GitScope.png), and confirm the existing source and demo links in [Experience.jsx](src/sections/Experience.jsx). Run the build and browser test after the replacement.

| Change | Related files | Acceptance check |
| --- | --- | --- |
| Identity update | Hero, index HTML, README, identity guide | The same public name and aliases appear in the built and rendered pages. |
| Preview image update | Banner SVG, social PNG and index HTML | The share image is a reachable 1200 × 630 PNG at the metadata URL. |
| Primary route update | Vite config, canonical, sitemap, custom 404 and deployment validation | The clean build loads under the exact published project prefix. |
| Contact update | Contact JSX and security and privacy guide | The fixed protocol recipient matches the current published professional address. |
| Motion update | App, global CSS and affected section | Both standard motion and the reduced-motion presentation remain usable. |

### Build output

```text
dist/
  index.html
  assets/
  projects/
  404.html
  banner.svg
  brajesh-kumar.jpg
  favicon.svg
  humans.txt
  robots.txt
  sitemap.xml
  social-preview.png
```

Vite copies public assets and builds the application modules. The workflow adds `revision.txt` to the deployment artifact so a live check can confirm the exact commit. Documentation screenshots stay in `docs/screenshots` and are not copied into the website.

### Interpreting verification

| Result | What was checked |
| --- | --- |
| Dependency audit | npm advisories for the resolved lockfile |
| Source and built SEO | Identity, metadata, structured-data relationships, exact canonical and static asset paths |
| Browser smoke test | Seven layouts, six sections, project and navigation links, images and contact controls |
| Accessibility automation | axe WCAG rules on mobile and desktop with the inquiry form open |
| Local documentation check | Markdown section counts, code fences and local references |
| Live SEO and release validation | Public Pages response, expected commit, role of the published tag and CDN bytes |

See [performance measurements](docs/performance.md) for the local build output and browser measurement procedure. See [the preservation report](docs/preservation.md) for the preserved files, constraints and evidence scope.

## Troubleshooting

| Symptom | First check |
| --- | --- |
| Vite reports a missing command | Run the locked install from the project root and check Node on PATH. |
| The development URL looks blank | Open the project path printed by Vite and check the console for a load failure. |
| Fonts differ between networks | Check whether the original font provider is reachable and inspect fallback fonts. |
| Project capture is missing | Check exact capitalization under `public/projects` and the base path in the request. |
| The contact button opens no mail client | Check the browser's registered mail handler or use the direct address. |
| Social card is outdated | Verify the live PNG and metadata first, then refresh the external service's cached preview. |
| A release check fails | Inspect the run against the requested commit and verify the tag was unused. |

## Frequently asked questions

### Where are the first-generation files?

The first generation lives in the separate [Portfolio-Genesis repository](https://github.com/brajesh31-dev/Portfolio-Genesis). Its live demo is one of the selected projects.

### Does the site fetch live project statistics?

The portfolio cards render bundled data. The scheduled README workflow queries GitHub independently, so runtime pages remain available if the GitHub API rate-limits anonymous requests.

### What does GitHub Pages publish?

The Pages workflow uploads the `dist` directory. The repository also includes documentation and scripts, and those remain outside the uploaded website artifact.

### Can I load the built JavaScript from the tag on jsDelivr?

The initial CDN set covers tracked SVG assets. The built files are hashed and packaged in the website release ZIP when a release is published. See [the CDN integration guide](CDN.md).

## Maintainer and license

[GitHub](https://github.com/brajesh31-dev) · [LinkedIn](https://www.linkedin.com/in/brajesh31/) · [Instagram](https://www.instagram.com/_brajesh31/) · [X](https://x.com/lord_Brajesh)

Maintained by Brajesh Kumar | brajesh31-dev. **Brajesh** is the given name and **brajesh31** the previous online alias.

[MIT](LICENSE) applies only to original contributions owned by Brajesh Kumar. The supplied workspace contained inherited source and a retained third-party copyright notice. The MIT grant does not cover that inherited material; its redistribution and relicensing remain on hold pending permission or a verified applicable license. See the [preservation record](docs/preservation.md).
