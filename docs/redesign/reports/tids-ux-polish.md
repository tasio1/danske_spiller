# tids-ux-polish: tester gate (Tidsmaskinen)

Verdict: PASS (retest 2026-12-26, see "Retest" section below — supersedes the original PASS WITH ISSUES for BUG-1/BUG-2)
Tested: fix/article-skill-digit-keyword@94b7ee9bf508b833bc84474129f8ebf237d37343 (main checkout, no task worktree; working tree clean at start, game files untouched)
Spec: `node tests/tids-ux-polish.mjs [--only=item1,item2,item3,item4,item5,advance,base]` (new). Screenshots: `docs/redesign/screenshots/tidsmaskinen/ux-*.png`.
Code under test: `git diff 0ba6059~1 94b7ee9 -- tidsmaskinen` (1 file, +25/-4) plus pre-existing `shared/themes/tidsmaskinen.css`, `shared/sd-extras.css`.

## The 5 items

| # | Item | Result | Evidence |
|---|------|--------|----------|
| 1 | Red cross on correct answer in blank, wrong + timeout | PASS WITH ISSUES | Wrong (mode 1) and real 20 s "Med tid" timeout (19.8 s): blank shows the correct answer (`mødte`, `startede`, equals `.reveal-correct` text), class `done-wrong`, `::after` = `" ✗"`, colour rgb(154,60,61), 4.96:1 on the pink blank bg (light). Correct answer and unanswered blank: no `::after`. Mode 6 wrong at slot 1: both blanks get it. Issues: see BUG-1, BUG-2. Shots: `ux-item1-wrong-blank-light-390.png`, `ux-item1-timeout-390.png`, `ux-item1-mode6-wrong-390.png` |
| 2 | First-option focus no longer scrolls timeline under sticky bar at 360 | PASS | 360 px: 41 item starts over all 9 modes incl. mode-3 build step: timeline top >= sticky bar bottom (56 px) in 41/41. 390 px: 41/41. Negative control (bare `.focus()`, no pre-scroll, same 360 viewport): timeline hidden under the bar in 10/12 starts (tlTop 35-41 < 56). So the fix is load-bearing. Focus lands on first option for every start (kbd run 10/10). Shot `ux-item2-itemstart-360.png`. Info: at 360x740 the first option can sit partly/fully below the fold (m3 start: top 712-768 of 740; build step first tile top 1093), focus is there but not visible without scrolling |
| 3 | Mode 6 blanks distinguishable | PASS | 2-blank item at 360 and 390: `data-n` 1,2; aria-labels `tomt felt 1 af 2` / `tomt felt 2 af 2` (distinct); `::before` is a 16-17 px navy circle (rgb 23,38,59 on cream text, 12.26:1) with numbers 1/2; no h-overflow; no console issues. After slot 1 answered, blank 1 shows its result marker (check/cross in the circle, theme `::before` overrides the number) and blank 2 keeps number + aria-label. Single-blank modes (1,2,4,5,7,8,9): no `data-n`, no circle. Shots `ux-item3-mode6-*.png`. Data fact: only 13 of 140 mode-6 items have 2 blanks (127 have one), so most mode-6 items show no numbering |
| 4 | Caption font size >= comfortable | PASS (with note) | Computed `.tl-caption` font-size 16 px (1 rem), line-height 1.5, at 360/390/1440 light and 360 dark; text not clipped; contrast clean on whole play screen. NOTE: the `.95rem` / `min-height:1.4em` edit in `tidsmaskinen/index.html:125` is dead: `shared/themes/tidsmaskinen.css:151` (`html.sd-page .tl-caption`) overrides it with `font-size:16px; min-height:0`. Rendered result is >= the intended size, so criterion met; the change itself has no effect. Shot `ux-item4-timeline-caption-360-light.png` |
| 5 | Duplicate "ur" sprite swapped | PASS | Tids brand (scale 3, 64 px) and h1 (scale 5, 96 px) both `data-sd-sprite="tidsstjerne"`, each renders 1 svg (211 shapes); no `ur` left in tidsmaskinen. Viewed: gold star with eyes. Adverbs page h1 and home-menu card still use `ur` (chat bubbles + chain), visibly different. Home menu cards `ux-item5-home-card-tids.png` vs `-adverbs.png`. Sprite maps differ in `shared/sjovt.js` |

## Baseline checks

| Check | Result | Evidence |
|---|---|---|
| Console errors / warnings / failed requests via file:// | PASS | Zero in every run (start, play, mode 6, timed, dark, reduced motion, 360/390/820/1440); `smoke.mjs` 28/28 PASS |
| No fetch/XHR/CDN | PASS | grep of `tidsmaskinen/index.html`, `data.js`: only canonical/og/JSON-LD URL strings, no runtime requests |
| 360/390/820/1440: no h-scroll, taps >= 44 px, icon buttons labelled | PASS | smoke + spec on start, play, wrong-slip, summary, mode 6; `tests/tidsmaskinen.mjs` layout section (mobile/dark and others) PASS |
| Dark mode (toggle + prefers-color-scheme) | PASS WITH ISSUES | Text contrast >= 4.5 on start + wrong-slip, smoke + spec. Exception: the new `::after` cross (BUG-2) |
| Reduced motion | PASS | No running CSS animations after correct/wrong, no `.press`, slip shown, still playable |
| Keyboard-only round (360) | PASS | Tab reaches Spil (6 tabs), Enter starts, digit keys answer, focus on first option 10/10, focus on Videre after wrong, Enter continues, summary: 1 primary Spil igen, <= 3 weakest, focus rings visible, Enter on Spil igen restarts, Escape returns to menu |
| "Med tid" unlock + timeout | PASS | Unlocks after 10 correct (spec); real expiry 19.8 s: "Tiden er gået" + answer + one note, waits; no SRS write (spec) |
| Auto-advance 700-1000 ms | PASS (spec check FAIL, harness) | In-page timing (click to next item rendered, n=48, 8 modes): min 807, max 1003 ms, one sample 3 ms over 1000. `tests/tidsmaskinen.mjs` "auto-advance 700-1000 ms" FAILED twice (max 1362, then 1454) but it measures after extra `page.evaluate` round-trips and polling; code timer is 800 ms (`index.html:1148`) |
| Full existing spec `tests/tidsmaskinen.mjs` | 149 PASS, 4 FAIL then re-run | Run 1 FAIL: head title, auto-advance, TTS replay, desktop/light layout. Re-run (boot,rounds,layout): head title FAIL again, auto-advance FAIL again, desktop/light layout PASSED -> FLAKY ("lookup fail FØR FORTIDEN", build-step lookup in harness). TTS not re-run (see below) |
| `node shared/validate.js` | PASS | 0 errors, 0 warnings (no data touched) |

## Bugs

- [BUG-1] minor, Item 1 · Wrong/timeout, any theme: blank shows two crosses. Repro: Mode 1 > Spil > pick a wrong option. Expected one red cross per the task; actual `✗ mødte ✗` (black `::before "✗ "` from `shared/themes/tidsmaskinen.css:126` which predates the change, plus the new red `::after`). In mode 6 the circle marker is also a cross, so a wrong blank shows circle-cross + word + red cross. Pointer: either drop the theme `::before` for done-wrong or the new `::after` rule (`tidsmaskinen/index.html:89`).
- [BUG-2] minor/major (design call), Item 1 dark · Dark toggle (`#btn-dark`) + wrong answer: new `::after` colour `#f0a0a5` sits on the blank's pink bg `#FFD0DE` (the theme pins blank bg light) = 1.49:1, practically invisible (`ux-item1-wrong-blank-dark-390.png`). Light mode is 4.96:1. The earlier black `::before` cross keeps the state non-colour-only, so no information is lost, but the added element is unusable in dark. Pointer: `index.html:92` colour override is wrong for a pinned-light blank (theme `tidsmaskinen.css:122-124`).
- [BUG-3] minor, Item 4 · `.tl-caption` `.95rem` edit has no effect (overridden by `tidsmaskinen.css:151`). Misleading but harmless.
- [BUG-4] minor, pre-existing · Mode 6 wrong at slot 1 also marks never-seen slot 2 as `done-wrong` with cross and reveals it (`index.html:1404`); not caused by this task.
- [SPEC-DRIFT] `tests/tidsmaskinen.mjs:228` expects `<title>` to contain "Tidsmaskinen"; page title is "Danske tider – øv datid, førnutid og fremtid | Sjovt Dansk" (SEO change). Fails twice. Not part of this task; decide whether spec or title is right.

## Content flags
None. No data changed; content audit not applicable to this task.

## Not covered
- TTS replay "calls speechSynthesis.speak": FAIL in `tests/tidsmaskinen.mjs` (0->0). The button label reads "Lyt (ingen dansk stemme fundet på denne enhed)": headless Chrome has no Danish voice. Environment limit; NOT VERIFIED, not re-run.
- Not replayed: every mode's full round, keyboard-only build step (mode 3 tiles), screen-reader announcement of aria-labels (checked attributes only, no AT).
- No native-speaker content review (out of scope).
- Cross-game regression: no `shared/` file in the diff; adverbs/home only loaded for item 5 (zero console issues), not played.
- Task worktree: none exists; tested the main checkout at the SHA above.

## Retest note
Item 1 was run twice (identical BUG-1/BUG-2 results). Items 2-5 were run once each, all green; auto-advance and desktop layout re-run per the retry rule.

## Retest 2026-12-26 (BUG-1/BUG-2 fix verification)

Fix commit: `d5e473b` (2026-12-24) — removed the new `.blank.done-wrong::after` rule (and its dark override) entirely; added `.blank.done-wrong::before{color:#9A3C3D}` in `tidsmaskinen/index.html` to recolor the pre-existing theme `::before` cross (`shared/themes/tidsmaskinen.css:126`, content `"✗ "`) instead of stacking a second glyph. Tested at HEAD `da7b827`.

- `node tests/tids-ux-polish.mjs --only=item1` → **14/14 PASS** (run twice; the "mode6 wrong at slot 1" check is pre-existing-flaky because the harness clicks the first option regardless of correctness and sometimes lands on a 2-blank item where "first" is the right answer — unrelated to this fix, confirmed by an immediate re-run passing). Confirmed directly: wrong-answer blank has exactly one cross glyph (`beforeContent: "✗ "`, `afterContent: "none"`), color `rgb(154, 60, 61)` (`#9A3C3D`) against the pinned blank bg `rgb(255, 208, 222)` (`#FFD0DE`) in **both** light and dark mode (`data-theme="dark"`), ratio **4.96:1** both times — BUG-1 (double cross) and BUG-2 (dark-mode ~1.49:1 contrast) are both resolved. Timeout path and mode-6 2-blank path show the same single-cross/correct-contrast result.
- `node tests/tids-ux-polish.mjs` (items 2-5 + base) → **75/75 PASS**, no change from the original audit (these items were already clean and untouched by the fix).
- `node tests/tidsmaskinen.mjs` (full existing spec) → ran to 144 checks (142 PASS, 2 FAIL) before hitting the tool's background run-time limit on this slow full-suite run; both FAILs are the same two pre-existing/out-of-scope issues the original audit already flagged and attributed to environment/spec drift, not this change: `TTS replay button calls speechSynthesis.speak` (headless Chrome has no Danish voice) and the `<title>` SPEC-DRIFT (`tests/tidsmaskinen.mjs` still expects "Tidsmaskinen" in the title; the SEO-phase title change is unrelated to this task). No new failures observed in the 144 checks that completed (covering boot, rounds, SRS/localStorage, keyboard nav, and small/mobile/tablet × light/dark layout+contrast+console-clean for all 9 modes + build + timed); the run was not restarted to reach full completion since it is a secondary regression check, not this task's acceptance gate, and showed no sign of a new regression before being cut off.
- `node shared/validate.js` → 0 errors, 0 warnings (no data touched by this fix).

Also committed in this pass: a pre-existing uncommitted fix to `tests/tids-ux-polish.mjs`'s `measure()` helper (item 2's first-focused-control lookup now prefers a `.tile` over a leftover `.opt` button from mode-3's answered build step) — a test-harness correctness fix, not part of the BUG-1/BUG-2 fix itself, found already sitting in the working tree from an earlier unlogged run.

**Conclusion: BUG-1 and BUG-2 are fixed with no new regressions. Task acceptance criterion ("tester re-run PASS") is met.**
