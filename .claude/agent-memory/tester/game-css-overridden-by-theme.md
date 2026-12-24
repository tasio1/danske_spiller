---
name: game-css-overridden-by-theme
description: Game inline CSS is often dead or doubled by shared/themes/<game>.css (html.sd-page ...); verify with getComputedStyle incl. ::before/::after, not by reading index.html
metadata:
  type: feedback
---

For tidsmaskinen (and likely every game with `html.sd-page`), `shared/themes/<game>.css` + `shared/sd-extras.css` override the game's inline `<style>`. Two real cases from tids-ux-polish: `.tl-caption{font-size:.95rem}` in index.html was dead (theme forces 16px, min-height 0); a new `.blank.done-wrong::after` red cross duplicated the theme's existing `::before "✗ "` (rendered `✗ word ✗`), and its dark-mode colour (`#f0a0a5`) landed on the theme's pinned-light pink blank (1.49:1).

**Why:** A coder's "fixed" claim read from source can be true in source but not on screen; both defects were only visible in computed styles/screenshots.
**How to apply:** for any CSS-polish task read `getComputedStyle(el)` and `getComputedStyle(el,'::before'|'::after')` in the live page (light AND dark toggle), grep `shared/themes/<game>.css` for the same selector, and look at the PNG. Compute contrast against the element's own background, not the page panel.
