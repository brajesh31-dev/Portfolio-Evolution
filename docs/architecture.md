# Portfolio Evolution architecture

## Contents

- [Entry points](#entry-points)
- [Section map](#section-map)
- [Responsive design](#responsive-design)
- [Animation and interaction](#animation-and-interaction)
- [Asset loading](#asset-loading)

## Entry points

[index.html](../index.html) supplies a readable identity summary, metadata and the React mount. [src/main.jsx](../src/main.jsx) imports the Tailwind entry stylesheet and mounts [App](../src/App.jsx) under StrictMode. Vite emits the processed markup and bundled JavaScript/CSS in `dist`. The application has no server renderer or API service.

```mermaid
flowchart TD
  H[index.html] --> F[Static identity and metadata]
  H --> R[React root]
  R --> A[App]
  A --> N[Navbar]
  A --> M[Main content]
  M --> P[Hero and project grid]
  M --> E[Experience and expertise]
  M --> C[Developer profile and contact]
```

## Section map

| Anchor | Component | Implementation |
| --- | --- | --- |
| `home` | [Hero](../src/sections/Hero.jsx) | Display title, name, introduction and portrait |
| `projects` | [Experience](../src/sections/Experience.jsx) | Local array renders screenshots, stack, source and demo links |
| `full-experience` | [FullExperience](../src/sections/FullExperience.jsx) | Local array renders public professional roles |
| `expertise` | [Skills](../src/sections/Skills.jsx) | Technical, community and development focus lists |
| `additional-details` | [Achievements](../src/sections/Achievements.jsx) | Public highlights, outreach and identity details |
| `contact` | [Contact](../src/sections/Contact.jsx) | Form state, mail client handoff and contact details |

About, Education and Footer are retained source components outside the active render tree. Editing one does not change the current homepage.

## Responsive design

[Tailwind configuration](../tailwind.config.js) maps color and font tokens. [Global CSS](../src/index.css) assembles Tailwind base, components and utilities, and defines the display title clamp, section anchor offset and Lenis integration. The main shell caps at 1400 pixels and keeps the original bordered layout. The hero uses a circular image with a maximum width sized to its available column. The project grid expands across breakpoints through the original utility classes.

At mobile widths, check the header, title, portrait and form fields against the physical viewport. At tablet widths, inspect the contact columns and the hero badge. On large desktop, check the portrait and project rows against the capped main column. Browser tests require the document scroll width to equal each of seven viewport widths.

## Animation and interaction

Framer Motion drives the hero entrance, section reveals and contact form transition. Intersection observers trigger section motion when content becomes visible. Lenis uses a frame callback installed by `App`; unmount cancels the scheduled frame and destroys the instance. Navbar links point to real anchors so the section destinations are also present in the DOM.

The contact section toggles form visibility with React state. On submission it encodes the text and opens a mail draft via the browser's mail protocol. The form does not post a request to this website.

## Asset loading

Vite rewrites entry-point assets using the configured Pages prefix. Public assets referenced by JSX use `import.meta.env.BASE_URL`. The portrait is loaded eagerly. Project shots are lazy-loaded with declared dimensions. The banner and PNG preview share the same design and serve separate surfaces. Google Fonts supplies the original Anton, Inter and Playfair Display families, with CSS fallbacks if unavailable.

```mermaid
flowchart LR
  Browser --> Document[index.html]
  Document --> CSS[Built stylesheet]
  Document --> JS[Built React bundle]
  JS --> Portrait[Local portrait]
  JS --> Shots[Lazy-loaded project shots]
  CSS --> Fonts[Google Fonts]
```
