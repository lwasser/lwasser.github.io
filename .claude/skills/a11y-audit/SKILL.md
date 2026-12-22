---
name: a11y-audit
description: Check accessibility (WCAG AA) after changing layouts, partials, shortcodes, navigation, JS, colors or interactive features. Runs axe on key pages plus a manual checklist.
---

# Accessibility audit

## Automated

```bash
scripts/build.sh
node scripts/a11y.mjs [/changed/page/ ...]
node scripts/contrast.mjs
```

* Pass the pages you changed as extra arguments.
* Exit code 2 means Playwright or axe is missing; ask the user before
  installing them (the script prints the command).
* Fix every FAIL (serious or critical). Report warn items to the user.

## Manual checklist

Check the changed feature in the source and in the built page:

* Keyboard: everything reachable with Tab in a logical order, with a
  visible focus style; no traps; Escape closes menus.
* Skip link works and lands on `<main id="main">`.
* One h1 per page; heading levels don't skip.
* Images have useful `alt`, or `alt=""` if decorative; decorative SVGs and
  icons have `aria-hidden="true"`.
* Buttons are `<button>`, links are `<a href>`; icon-only controls have an
  `aria-label`.
* Toggles set `aria-expanded` and `aria-controls`; filters set
  `aria-pressed` or use real form controls.
* Link text makes sense alone (no bare "click here").
* Motion respects `prefers-reduced-motion`.
* Text stays readable at 200% zoom.

Don't remove existing `aria-*` attributes, skip links or landmarks.
