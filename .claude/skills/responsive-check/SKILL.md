---
name: responsive-check
description: Check how pages render from small phones to large desktops after any layout, SCSS, image or navigation change. Screenshots key pages at 320-1536px and flags horizontal overflow.
---

# Responsive check

```bash
scripts/build.sh
node scripts/responsive.mjs [/changed/page/ ...]
```

* Widths: 320, 375, 640, 768, 1024, 1280, 1536.
* FAIL lines name the elements wider than the viewport; fix those first.
* Exit code 2 means Playwright is missing; ask the user before installing.

## Review the screenshots

Screenshots are in `_law_tests/screenshots/` as `<page>-<width>.png`.
Read the ones for changed pages, at least 320, 768 and 1280, and look for:

* Text overflowing or clipped; long words or URLs breaking layout.
* Cards or grids too cramped, or a single column stretched too wide.
* Navigation: menu toggle shows on small screens, full nav on large.
* Images cropped badly, stretched or too large on mobile.
* Tap targets smaller than about 44px on mobile.
* Uneven spacing between sections at a breakpoint.

Report what you found briefly, with the page and width.
