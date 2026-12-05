# Security, privacy and accessibility

## Data flow

The site is static. It has no account system, analytics tag, contact database or submission endpoint. The contact form keeps name, email and message in React memory. On explicit submit, data is encoded into a mail draft. The visitor's mail handler receives the draft and sends it only on a separate user action. A public direct-address link supports browsers with no configured mail handler.

```mermaid
flowchart LR
  V[Visitor] --> F[Local form fields]
  F --> E[Encoded mail draft]
  E --> M[Registered mail application]
  M -->|Visitor chooses to send| I[Professional inbox]
```

## Trust boundaries

React escapes displayed JSX text. Contact fields are sent to a fixed email address; user-controlled data is encoded before joining the mail URL. The site includes no third-party form scripts, dynamic HTML injection or public API credentials. Visitors make a separate request to Google Fonts for font resources. External project and social sites have their own policies and data handling.

Screenshots and local backups have separate scopes. Final shots appear in documentation; pre-customization shots and their hashes stay under the ignored baseline directory. Review binary assets for provenance and content before any public release.

## Dependency and workflow hygiene

Use locked dependencies and review audit advisories with `npm audit`. Pin Actions to a commit and grant write permissions only to the operations that require them. Treat log output and asset names as public. Never put account tokens, verification credentials or private contact details in workflow files or example commands.

Report an issue with a public reproduction that omits personal or credential data. If reporting a sensitive vulnerability, contact the verified professional mailbox privately before opening a public issue. Include the affected URL, source commit, symptoms and minimum safe reproduction.

## Accessibility checks

The app provides one primary heading, semantic sections, real links and descriptive names for contact form controls. Project images include alternative text. Browser validation checks viewport overflow, image decode, form visibility and axe WCAG rules at representative phone and desktop widths. Run keyboard checks from the header through the project links and contact controls. Verify the browser outline is visible, check at increased text zoom, and confirm success with both light and dark browser settings.

Automated checks cover only the rendered controls and states exercised by the script. A manual screen-reader audit, zoom stress test and complete motion preference review are separate work.
