---
name: brand-colors
description: How colors must be defined and used on the site. Use whenever a color, background, border or palette is added or changed in SCSS, layouts or hugo.toml.
---

# Brand colors

All colors come from `[params.theme.colors]` in `hugo.toml`.

## How a color flows

1. Defined in `hugo.toml` under `[params.theme.colors]`, with a comment
   giving its use and contrast ratio (match the existing comments).
2. Mapped to a CSS custom property in
   `themes/law-hugo-clean/layouts/_default/baseof.html`, e.g.
   `{{ with $colors.link }}--color-link: {{ . }};{{ end }}`.
   A new TOML key does nothing until this line exists.
3. Used in SCSS as `var(--color-link)`. No hex fallback.

## Rules

* No hex, `rgb()`, `hsl()` or named colors in SCSS outside
  `_variables.scss`.
* Reuse an existing key when the role matches; add a key only for a new
  role, and name it by role (`codeBg`), not by hue (`darkPurple`).
* Inline styles in layouts follow the same rule.

## Check

```bash
scripts/check-colors.sh
node scripts/contrast.mjs
```

* Both must pass. When adding a key used for text or a background, add its
  pair to `PAIRS` in `scripts/contrast.mjs`.
* Run the `build-site` skill.
