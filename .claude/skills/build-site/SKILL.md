---
name: build-site
description: Build the Hugo site after any change to content, layouts, SCSS, JS or hugo.toml, before reporting work as done. Builds with local Hugo and Hugo 0.118.2 (the CI version).
---

# Build the site

Run after every change, before saying the work is done:

```bash
scripts/build.sh
```

* PASS for both builds is required. Report any WARN lines.
* If it says Hugo 0.118.2 is not installed, ask the user before running
  `scripts/build.sh --install-0118` (downloads it to `~/.cache`).
* On failure, fix the cause and rebuild. Don't report done on a failed or
  skipped build; say plainly which build was skipped.
* For visual changes, also run `hugo server -D` and load the changed pages.
