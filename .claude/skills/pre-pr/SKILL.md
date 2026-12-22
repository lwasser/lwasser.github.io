---
name: pre-pr
description: Run every site check before a commit or pull request, or when the user asks to check everything. Runs build, colors, contrast, accessibility and responsive checks and gives a short report.
---

# Pre-PR checks

Run in order; keep going after a failure so the report is complete:

```bash
scripts/build.sh
scripts/check-colors.sh
node scripts/contrast.mjs
node scripts/a11y.mjs
node scripts/responsive.mjs
```

Then do the manual parts of the `a11y-audit` and `responsive-check`
skills for the pages this change touched.

## Report

One line per check, then only the failures:

```text
build       PASS (local, 0.118.2)
colors      FAIL 4 hardcoded
contrast    PASS
a11y        PASS
responsive  FAIL /blog/ @ 320px
```

Say which checks were skipped and why. Don't call the change ready while
anything fails or was skipped.
