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
- [Maintainer and license](#maintainer-and-license)

## Explore the portfolio

The homepage opens with a portrait and introduction, followed by a project grid, professional experience, technical skills, developer profile and contact. The desktop navigation links to page sections. On phones the header keeps the home and contact links and the sections follow in reading order.

The intended deployment is [Portfolio Evolution on GitHub Pages](https://brajesh31-dev.github.io/Portfolio-Evolution/). The separately maintained [Portfolio-Genesis](https://github.com/brajesh31-dev/Portfolio-Genesis) is the first generation.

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
- CI and documentation status pending
- Pages verification pending
- GitHub release pending
- CDN verification pending
<!-- status:end -->

The workflow refreshes this block at 9 AM and 9 PM IST or on manual dispatch. Each workflow result identifies its source commit.

## Deployment and releases

The [deployment runbook](docs/deployment.md) covers Pages configuration, validation, release artifacts and rollback. The production build targets the project path and deploys only the generated website. The [SEO guide](docs/seo.md) explains canonical URLs, social sharing and crawl verification. The [CDN guide](CDN.md) covers version-pinned distribution and byte verification.

## Maintainer and license

[GitHub](https://github.com/brajesh31-dev) · [LinkedIn](https://www.linkedin.com/in/brajesh31/) · [Instagram](https://www.instagram.com/_brajesh31/) · [X](https://x.com/lord_Brajesh)

Maintained by Brajesh Kumar | brajesh31-dev. **Brajesh** is the given name and **brajesh31** the previous online alias.

The supplied workspace had no license or upstream provenance. Redistribution and MIT relicensing require evidence of permission for the inherited code and design. See the [preservation record](docs/preservation.md).
