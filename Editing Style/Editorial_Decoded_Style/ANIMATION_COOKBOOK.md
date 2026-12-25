# Style 2 — Animation & Object Cookbook

Reusable recipes for the Editorial Decoded style, distilled from frame-by-frame analysis of four Turag Decodes videos (2026-12-25). **v9.7: the build law is `SHOT_BIBLE.md` (templates S01–S23 + decision table + `templates/` HTML starters); this cookbook supplies the animation mechanics inside those templates — where numbers disagree, the Shot Bible wins.** Grammar only — every build must be freshly authored for Labib's topic; never copy a reference frame or asset.

**v9.6 pacing/quality globals (apply to every recipe, asserted):**
- Meaningful visual change **every 2–3s**; **no static frame >5.0s**; ≥13 change-episodes/min; ≥110 visual beats per 8 min. Pre-render assert max-gap/episodes-per-min/median-interval and print them. A slow push-in alone is not a change; changes must move hero-area pixels (object/card/photo/number), not tiny labels.
- Asset sizes: hero object/card 12–37% frame area; stock/photo ≥35% frame width or full-bleed; logos 80–90px list / 150–270px wall wordmarks / ≥130px hero; serif headline 96–165px, hero numbers 96–215px are the biggest text, Bangla headline 56–118px (Shot Bible §3/§7).
- Render native 1920×1080 **PNG** frames (no JPEG, no upscale), no grain/noise textures; export ABR floor `-b:v 20M -minrate 16M -maxrate 24M -bufsize 48M`, preset slow, `-g 60`, yuv420p tv-range bt709, AAC 320k; measured video bitrate ≥16 Mbps asserted with ffprobe.

**Global motion rules (apply to every recipe):**
- Ease-out cubic (`cubic-bezier(.22,.61,.36,1)` / `1-(1-t)^3`) unless stated; overshoot only for stamp slam and tiny logo pop.
- Animation **lands on the spoken word/number** (start 0.3–1.0s before the cue, finish exactly on it). Verify against word timestamps before render.
- Exits are forbidden by default: shrink-to-corner, grey-out, strike-through, or canvas wipe instead of disappearing.
- Every scene gets a slow push-in (scale 1.00→1.03–1.06 over the scene) or parallax drift; frame never fully static.
- Build in HTML/CSS/SVG/canvas sprites via headless Chromium CDP (Base64 fonts) composited with OpenCV/FFmpeg, or draw directly in OpenCV — same engine family as the V9 blueprint. Cap workers to available CPU/RAM.

---

## 1. Live count-up number (with physical form)
- **When:** the spoken number is the story (price, %, population, days).
- **Build:** hero number (Bengali or Latin digits, separators) + a physical twin beside/under it: money stack growing in steps, dot wall, capsule row emptying, gauge. Count passes through messy intermediate values.
- **Timing:** 1.6–3.6s for large numbers, up to ~7.5s for day-counters (1→365); ease-out so the last digits settle. Ends exactly as the voice finishes the number; then the number shrinks into a small label and stays in frame.
- **Sync:** start on the clause before the number; land on the number. Footnote source/qualifier fades in under it.

## 2. Waffle / icon-grid fill
- **When:** "X% of people…" — proportion of a population.
- **Build:** grid of person/object icons (e.g. 10×10 or 1000 mini-icons); fill sweeps left→right by column in signal red; remainder stays grey/cream.
- **Timing:** fill ~1–1.5s; the finished % may be shown whole before the fill (fact mode) or count with it (story mode). A second color wave can recolor the filled set when the argument turns ("…and now they are your competitors").

## 3. Stacked bar with ghost marker
- **When:** a share grows from A% to B% over time.
- **Build:** empty track sits on canvas during the voice setup (~2–4s), fill grows to A (~1s), number fades in; later the fill extends to B in 0.3–0.6s while the old A value drops below as a grey ghost marker with a hairline — history stays visible.
- **Sync:** extension lands on "এখন B পার্সেন্ট".

## 4. Pie slice draw
- **When:** share of a whole, especially money split.
- **Build:** cream circle fades/scales in over darkened stock or canvas; red slice draws clockwise ~1.2s ease-out; label appears only after the slice completes. A second smaller pie later for comparison, same language.

## 5. Price-tag / date strike-replace
- **When:** price or deadline changed.
- **Build:** paper price-tag card (hole + string dot, slight rotation, hard shadow) or big date; old value greys and is struck through (stroke draw 0.3–0.6s), new value pops in red beside it (~0.6s). Never erase the old value.
- **Sync:** strike lands on the verb ("এগিয়ে এনেছে", "কমেছে").

## 6. Funnel / flow
- **When:** many inputs → few outputs (applicants→jobs, money→platform).
- **Build:** funnel or dotted path; items (coins, icons, logos) travel the path in a stream, most fall away, few arrive. Dotted path draws on first (~0.8s), stream runs while the voice explains, arrival pops the result number.
- **Sync:** stream starts on the mechanism clause; result lands on the outcome number.

## 7. Object-metaphor state change
- **When:** an abstract argument has a physical analogue (moat drying = moat gone; blister emptying = days passing; shadow length = UV; gauge needle = risk).
- **Build:** one isometric/object render on paper/green canvas, soft shadow; animate its *state*, not its position. Competitor balls roll in as water level falls; capsules vanish one by one synced to a day counter.
- **Timing:** continuous over the whole clause (5–15s), state change completes on the verdict word.

## 8. Logo wall stagger / logo cascade
- **When:** voice names companies/products in a list.
- **Build:** official logos **large** (list icons 80–90px, wall wordmarks 150–270px wide, hero ≥130px; white tiles + shadow) fade+rise (~4px) one by one, **0.4–0.8s apart, in the exact order the voice names them**; a second row/group can land together on the summarizing phrase ("আটটা বড় কোম্পানি"). Small 52px logos are banned (v9.6).
- **Sync:** each logo lands on its spoken name — this is the single most "human-edited" cue; never pre-show the full wall.

## 9. Document / website card
- **When:** evidence — news, paper, ad, checkout page, policy.
- **Build:** real capture cropped to the relevant region as a paper card (white border, tilt −2°…+2°, soft shadow); slow pan/zoom across it (Ken Burns, floating-point); key phrase gets red highlight sweep or a stamp slam (`UNVERIFIED`, `LEAKED`) on the judgment word. Browser chrome only as a small address-bar pill when the URL itself matters.
- **Rule:** real capture only; never fabricate a document. Source/date micro-label under the card.

## 10. Quote card
- **When:** a named person said something load-bearing.
- **Build:** near-black canvas; portrait photo card (rounded rectangle) + name/org label enters first (1–2s before the quote), quote text fades in (~0.8s), key word turns red as the voice reaches it.

## 11. Map arc
- **When:** geography, access, geopolitics.
- **Build:** dark navy map, faint outlines; origin region filled blue, destination dot red/amber; arc line draws on (~1.2s); arc recolors with argument turns (blue = open, red + ✕ = blocked, green = restored); label chips accumulate under the map clause by clause.

## 12. Checklist build
- **When:** criteria, red flags, "check these before you buy/believe".
- **Build:** cream checklist card; each row's tick draws (green) or flag stamps (red) exactly as the voice asks that item; completed rows stay, current row slightly emphasized.

## 13. Headline tape / stamp reveal
- **When:** punch word, verdict, warning.
- **Build:** headline words reveal in reading order (mask/rise, 0.26–0.4s each, no bounce); the red word lands last on the spoken punch. Stamp variant: scale-down slam ~0.3s with slight rotation — the one allowed impact/overshoot.

## 14. Chapter transition set
- **Photo chapter:** full-bleed darkened stock + huge chapter title + chapter pill appears; hold 2–4s, then canvas.
- **Canvas pan:** camera slides sideways to the neighboring canvas (0.4–0.7s ease-in-out) — the world is one long desk.
- **Halftone dot wipe / red-edge wipe:** 0.6–0.8s, only at big turns. Hard cut otherwise. No spin/zoom-blur/glitch, ever.
- **Logo sting (optional, once, after hook):** short original Labib wordmark reveal ≤2.5s; never imitate another channel's sting.

## 15. Card shrink-to-corner (scene hand-off)
- **When:** a big evidence card must make room for the next build without leaving the story.
- **Build:** card scales down and slides to a corner over ~1.2s ease-out, stays visible as a thumbnail of the argument while the new element builds in the freed space. This single move is the backbone of build-not-cut continuity.

---

## Sync + pacing + quality checklist (run before render, assert after encode)
- [ ] Beat-density assert passed: max static gap ≤5.0s, ≥13 change-episodes/min, median episode interval ≤3.5s, ≥110 visual beats per 8 min
- [ ] Every asset meets size grammar (hero 12–37% area, photo/stock ≥35%W or full-bleed, logos ≥80px, number biggest text); stock/photo source ≥1920px asserted
- [ ] Native 1920×1080 PNG frames, no grain texture; post-encode ffprobe video bitrate ≥16 Mbps, yuv420p tv-range, keyint 60
- [ ] Every count-up ends on its spoken number (word timestamp ±0.15s)
- [ ] Every logo/card/tick lands on its spoken name/clause
- [ ] No element exits by vanishing; hand-offs use shrink/grey/strike/wipe
- [ ] One hero + one accent per frame; footnote under every number
- [ ] Bottom ~12% kept clear for subtitle; chapter pill present outside hook/stock
- [ ] Slow push-in on every scene; easing ease-out; overshoot only stamp/pop
