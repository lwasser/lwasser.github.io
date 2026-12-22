---
name: scss-standards
description: Rules for writing or changing SCSS in themes/law-hugo-clean/assets/css. Use before adding or editing any style, component or layout CSS.
---

# SCSS standards

Theme styles live in `themes/law-hugo-clean/assets/css/`, one partial per
component, imported in `main.scss`.

## Before writing a rule

* Search for an existing rule or class first; extend it instead of adding
  a new one.
* Check `_variables.scss` and `_mixins.scss`. Use what is there:
  * Spacing: `$spacing-*`, `$fluid-space-*`. No raw `px` spacing.
  * Breakpoints: `$breakpoint-sm|md|lg|xl|2xl`.
  * Mixins: `container`, `card-base`, `focus-ring`, `responsive-grid`,
    `grid-auto-fit`, `stack-to-row`, `fluid-font`, `line-clamp` and more.
* Colors: follow the `brand-colors` skill.

## Writing rules

* Mobile first: base styles for small screens, then
  `@media (min-width: $breakpoint-*)`. No `max-width` queries.
* Nest to mirror the DOM, at most 3 levels deep.
* No duplicate properties or repeated blocks; make a mixin if a pattern
  appears twice.
* Use `rem` for sizes, `clamp()` for fluid type and spacing.
* Every interactive element gets a visible `:focus-visible` style
  (`focus-ring` mixin).
* Animations and transitions go inside
  `@media (prefers-reduced-motion: no-preference)` or are disabled in
  `reduce`.
* Wrap lines at 79 characters.
* Remove rules that the change makes unused.

## Check

* Run `scripts/check-colors.sh`.
* Run the `build-site` skill.
* If the change could affect other pages, name them for the user to check.
