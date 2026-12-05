# Source preservation and provenance

## Baseline

A local, ignored `.baseline-*` directory stores the original source snapshot and `SHA256SUMS.txt`. This directory includes pre-customization identity and contact information and is intentionally excluded from both Git and the website build. Before-and-after captures use the original browser viewport widths of 320, 375, 425, 768, 1024, 1440 and 1920 pixels.

## Preservation scope

The JSX component files, section order, Tailwind config, CSS palette, typography, Framer Motion transitions, Lenis integration and desktop grid were retained. Public identity content, project entries, profile image, contact destination, SEO and Pages path were edited. Layout changes address small viewport overflow and heading or link semantics.

The inherited `About`, `Education` and `Footer` modules are outside the active component tree. They were reviewed for stale owner information. The source retains the original filenames and exported component names.

The baseline manifest contains 30 files, all of which retain their original paths in the personalized tree. The seven baseline captures each rendered the six active sections. The final captures rendered the same six sections with no captured page exceptions. At 320 px and 768 px, the original document was 349 px and 791 px wide. The corrected build matched the viewport at all seven widths.

The supplied footer included a copyright statement. Its original text is retained in a source comment. The branding checker allows only that exact comment at its source path. The inactive Footer component is omitted from the application build.

## History and rights

The supplied directory had no Git history, upstream remote or LICENSE. The authorized GitHub repository was empty when inspected. Local VS Code history had no matching Portfolio Evolution entries. No older source commits were reconstructed from file timestamps or from a separate portfolio repository.

Obtain the upstream source, rights holder's permission or applicable license before distributing the inherited layout and code. Preserve any actual copyright notices, applicable asset requirements and upstream license terms. A standard MIT grant for original contributions cannot establish rights to the inherited source.

## Reproducing the comparison

Start the baseline and current site locally using compatible dependencies. Capture both with the same viewport, waiting for fonts and section entrance animations. Compare the component tree, section boundaries, fonts, spacing, interactions and scroll width. Compare file contents to the baseline checksums and account for each modified original path before signing off.

