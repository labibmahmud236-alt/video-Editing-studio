---
name: labib-video-studio
description: Use before planning, researching, designing, or editing any video in this studio workspace, whenever the user provides a voiceover, script, raw clip, or asks to create or revise a YouTube video.
---

# Labib Video Studio — Permanent Production Standard (v9.8 — Geometry/Zero-Repeat-Ledger/Transition/Spoken-Logo/Label-Overflow Asserts + Readable Pacing + Two Selectable Styles + Style 2 SHOT BIBLE + Bitrate-Floor Quality + Untouched Raw Voice + Word-Timed Sync)

## Overview — Two House Styles, User Picks Per Video (v9.5, 2026-12-25)
This studio has **two permanent house styles** for Bengali & English YouTube videos. Neither replaces the other:
- **Style 1 — V9 Gold Kinetic** (matte-obsidian/gold motion graphics; full spec in this file + `Editing Style/V9_Gold_Kinetic_Blueprint/`).
- **Style 2 — Editorial Decoded** (paper-collage documentary: cream/deep-green/black canvases, build-not-cut scenes, physical data-viz, voice-locked count-ups; full spec in `Editing Style/Editorial_Decoded_Style/SHOT_BIBLE.md` (v9.7, the law) + `STYLE_GUIDE.md` + `ANIMATION_COOKBOOK.md` + `templates/`).

**STYLE SELECTION RITUAL (mandatory, before anything else):** when the user provides audio/script and asks for a video, do NOT start the full render. First understand the topic, then present **sample previews of BOTH styles** — 2–3 representative frames per style rendered on the *same spoken beat* from the user's own audio (plus a 5–8s sample clip per style when feasible), using `References/style-samples/` as the visual reference for what each style looks like. The user picks Style 1 or Style 2; the entire video is then made in that style only — never mix the two systems inside one video. If the user already named a style in their request, skip the sample step and use it. Thumbnail rules (editorial collage, never the host's photo) apply whichever style is picked.

**CANONICAL #1 APPROVED MASTER BENCHMARK (USER SIGNED OFF):**
- **Master Video:** `Approved Videos/V9_APPROVED_MASTER_ai-claude-curzon-hall-gold-kinetic.mp4`
- **Reusable Engine Blueprint:** `Editing Style/V9_Gold_Kinetic_Blueprint/` (`v9_sprites.mjs`, `v9_render.py`, `v9_audio.py`, `capture_live_webs_v2.mjs`)
- **Foundational Graphic Style Ref:** `References/GOLD_STYLE_REF_F92180E3.mp4`

**PERMANENT DIRECTIVE FROM LABIB MAHMUD:** Style 1 videos replicate the exact visual style, rhythm, hybrid media balance, custom motion-graphics craft, typography, transitions, and sound design of **`V9_APPROVED_MASTER_ai-claude-curzon-hall-gold-kinetic.mp4`**. Style 2 videos follow the Editorial Decoded guide instead. The user chooses per video via the Style Selection Ritual above; the common laws (untouched voice, word-timed sync, zero-repeat fresh media, thumbnail standard, export standard) bind both styles equally.

---

## v9.8 Correctness, Zero-Repeat Ledger, Transition & Readable-Pacing Laws (2026-12-27 — Direct User Complaint, bind BOTH styles)

User complaints that created this section: an arc/rainbow stroke drifted off its path with a squashed round cap; the same stock/photo/person image and AI-made screens kept reappearing inside one video and across videos; a red line rose on its own and ended without revealing anything, and the same transition was used everywhere; logos of companies never spoken about appeared on screen; bar/chart labels spilled outside their bars; and frames left before they could be read/seen ("frame আসতে না আসতেই চলে যায়"). The six laws below are asserted, not vibes. Where any older section disagrees, v9.8 wins.

### 1. GEOMETRY ASSERT (arc / rainbow / line / path animation)
- The stroke stays **on its path** for the whole animation — the drawn stroke, its leading cap, and any dot/marker riding it follow the exact path geometry at every progress value.
- **Round caps must never look squashed/flattened:** never apply non-uniform scaling (`scaleX != scaleY`, `preserveAspectRatio="none"`, stretched viewBox, CSS width/height distortion) to any element containing a stroked path. Scale uniformly only; if the stage aspect changes, recompute the path coordinates instead of stretching.
- **Caps are never clipped:** leave padding of at least `stroke-width/2 + 2px` around the path bounding box inside its SVG/clip container so the round cap at both ends renders whole.
- **Pre-render frame audit (fail = fix before render):** render/inspect audit frames at animation start, mid-point, and end for every arc/line/path beat; verify stroke-on-path, round (not elliptical) cap, no cap clipping. A squashed or off-path stroke in any audit frame blocks the render.

### 2. ZERO-REPEAT LEDGER (both styles, within AND across videos)
- **Nothing appears twice** — not inside one video, not video after video: stock footage, stock images, photos of a person, and AI-made frames/screens/graphics are each used **exactly once, ever**.
- **Every frame gets its own asset:** for each beat/frame, search and download a separate asset, or author/generate a brand-new graphic/screen. Reusing a previous beat's or previous video's asset because it "fits" is banned. If the same person must appear again, use a **different photo of that person every time** (different shot/crop/source — the same image file or near-duplicate never returns). Callback beats (Style 2 S16/S21) re-state earlier evidence with **fresh assets**, never the same card/photo/screen again.
- **Asset ledger (mandatory):** maintain a persistent ledger (e.g. `asset-ledger.json` in the studio workspace, carried across videos) recording for every asset: **name, content hash (sha256; perceptual dHash for images/video frames where feasible), type, source, and which video/beat used it**. Append every asset of the current video before render.
- **Pre-render assert (fail = do not render):** assert no duplicate hash and no duplicate asset name within the current video's asset list, and no hash/name collision against the ledger of all previous videos. Any duplicate = replace that asset with a fresh one, update the ledger, re-assert.

### 3. TRANSITION GRAMMAR (varied, CapCut-style; a line must reveal)
- **A red line/mark never rises alone and just ends.** A drawn line works as a **wipe**: as the line advances, the new frame is revealed behind it and the old frame is erased — the line is the moving edge of the transition, not decoration on top of a static frame. The same applies to gold/other coloured line wipes in Style 1.
- **Vary transitions like a human editor (CapCut grammar):** choose per cut what fits the beat — line/edge **wipe**, **slide/push**, **fade/dissolve**, **zoom** (in/out through), **mask reveal** (shape/text/object mask), plus each style's signature moves (Style 1 diagonal gold whip-wipe, Style 2 red-edge wipe / halftone dot wipe / canvas pan). Keep them clean and editorial (no spin/glitch/rainbow effects), 0.35–0.8s, landing on the spoken cue.
- **Never the same transition twice in a row**, and no single transition may dominate the video (as a guide, no one type on more than ~40% of cuts). Record the transition type per cut in the beat plan; pre-render assert: no two consecutive cuts share a transition type.

### 4. SPOKEN-COMPANY-ONLY LOGO LAW
- Show **only** the logo/photo of the company/subject actually being spoken about in that beat. Another company's logo on screen while the voice talks about a different company is a defect, never filler/decoration.
- **Sole exception:** a comparison/list beat where **every** company shown is named in the voice for that beat (logo wall/roster/cascade) — each logo still lands on its own spoken name.
- **Pre-render assert (fail = fix before render):** for every beat, the list of logos/company images on screen must exactly match the company/subject names spoken in that beat (from the word-timed transcript). Any on-screen logo with no matching spoken name blocks the render. This binds thumbnails too: only companies actually discussed in the video.

### 5. LABEL OVERFLOW ASSERT (bars/charts)
- Text placed inside a bar/chart segment stays **fully inside that bar** — never spilling past its edges, never half-in/half-out.
- **Measure before render:** measure the label's rendered width/height (canvas `measureText`, SVG `getBBox`, or DOM bounding box at final font/size) and fit it with padding inside the bar: shrink the font, reposition, wrap to two lines, or widen the bar until it fits. If it still cannot fit legibly inside, move the label cleanly outside with a leader — a label straddling the bar edge is banned.
- **Pre-render assert (fail = do not render):** for every bar/chart label, assert label bbox ⊆ bar bbox (with ≥8px padding) at every animation state where the label is visible, including mid-grow states. Overflow = fix font/position/bar, re-assert.

### 6. READABLE PACING (v9.8 — REPLACES the v9.6 pacing numbers, both styles)
The v9.6 pressure — visual change every 2–3s, median interval ≤3.5s, ≥13 episodes/min, ≥110 beats per 8 minutes, static frame >5.0s banned — is **cancelled**. Reason (user, 2026-12-27): frames left before they could be read or seen ("frame আসতে না আসতেই চলে যায়"). Style 1's calmer timing model is now the model for both styles:
- **Scene average 6–10s** (a scene/canvas may live longer only while it keeps building readably).
- **Build/change inside a scene every 3–5s** — a meaningful new element, card build, count-up landing, photo/logo swap, stamp/strike — locked to spoken words, never faster just to hit a density number.
- **Minimum hold ≥2.5s:** no meaningful frame/screen/composition is shown for less than 2.5s; the viewer must get time to read and see it. (Entrance animations and transition frames are not "holds"; the settled composition must hold ≥2.5s.)
- **Maximum static ≤10s:** no static frame longer than 10s (end card excepted); slow push-in alone does not reset the static clock.
- **Beat-density assert (new numbers, fail = do not render):** from the timeline assert `median_visual_hold` between **3.5–5.0s**, `min_hold >= 2.5s`, `max_static_gap <= 10s`. Print the numbers in the sync report. A 7–8 minute video lands at roughly **60–90 visual beats** — that is correct, not a shortfall. Do not split clauses or invent micro-changes to inflate the count.
- Everything else in v9.6 (asset grammar sizes, bitrate-floor quality) and v9.7 (Shot Bible templates) stays in force; only the pacing numbers above replace v9.6's.

---

## v9.7 Style 2 SHOT BIBLE Law (2026-12-25 — Direct User Mandate, Style 2 only)

User was still not satisfied with the proof samples and supplied two reference videos with the order: when Style 2 is selected, build **exactly like those videos** — moving stock footage/images, company icons/logos, real-time animation and objects, all large and beautiful, locked to the voice. **Simplifying in our own way is BANNED.** The only limit: never copy their footage/frames/assets/text — the grammar/layout/typography/motion is measured and followed exactly, every asset fresh from free sources.

- **Canonical spec:** `Editing Style/Editorial_Decoded_Style/SHOT_BIBLE.md` — unified catalog of **23 templates (S01–S23)** measured from the two reference videos (509s + 577s), each with a buildable recipe (layout %, sizes @1920×1080, hex, typography, asset spec/treatment, entrance/stagger/camera/hold/exit, voice-sync), plus canvas system, color semantic law (blue=closed/AI, red=open/danger, green=permitted), typography system, subtitle spec, chapter pill spec, pacing, asset sourcing pipeline, and a spoken-beat → template decision table. Reusable HTML starters in `Editorial_Decoded_Style/templates/` (S01, S09, S02/S11, S14/S10). Serif display headline + chapter pill + mono kicker are the default (second reference video's dominant grammar); the first video's sans-headline variant is documented as the alternative in the Bible.
- **Beat plan must cite template codes:** every beat in the plan carries its S-code (S01–S23) chosen via the Bible decision table; no template twice in a row (callback S16/S21 excepted). A beat with no S-code = plan not ready.
- **No simplification:** element sizes, logo sizes, stock/photo display sizes, stagger/count-up/strike timings and hold discipline follow the Bible numbers; shrinking elements to fit an easier build is a defect, not a style choice. v9.6 asset-grammar + quality laws remain fully in force (≥16 Mbps measured, native PNG frames, no grain); pacing follows the **v9.8 Readable Pacing law** (scene avg 6–10s, build/change every 3–5s, min hold ≥2.5s, max static ≤10s), which replaced the v9.6 2–3s-change numbers.
- **Fonts:** Style 2 serif/mono/sans = Playfair Display + IBM Plex Mono + Inter (OFL, in `Brand Kit/Fonts/editorial/` with LICENSES.md), Bangla = Lipighor/CharuChandan, all Base64-embedded with `document.fonts.ready` assert. Subtitle = one line, no bar, 45–48px @1080p, bottom 91–95% zone; chapter pill top-left (off on hook/sting/credits).

---

## v9.6 Pacing, Asset-Grammar & Quality Laws (2026-12-25 — Direct User Mandate, bind BOTH styles)

User complaint that created this section: our Style 2 did not look like the reference (small icons/photos, empty canvas, one frame held far too long) and looked blurry/"ঝিরঝিরে" after Premiere Pro HD conversion. Measured causes: 54 beats/777s (median beat 15.6s, 28.3% of runtime in >5s static gaps vs reference 1–2%), photo cards only ~15.5% of frame, logos 52px, JPEG-q93 sprite frames, repeating-gradient paper grain, and a CRF16/veryfast flat-frame encode at only **0.89 Mbps** (download version 0.12 Mbps) that breaks under Premiere/YouTube/Facebook re-encode. The laws below are numeric and asserted, not vibes.

### PACING LAW — SUPERSEDED BY v9.8 READABLE PACING (2026-12-27)
The original v9.6 numbers (change every 2–3s, median interval ≤3.5s, ≥13 episodes/min, ≥110 beats/8min, static >5.0s banned) are **cancelled** — the user found frames left before they could be read/seen ("frame আসতে না আসতেই চলে যায়"). The binding law is **v9.8 §6 Readable Pacing** above: scene average 6–10s, build/change every 3–5s inside the scene, **min hold ≥2.5s** for every meaningful frame/screen, **max static ≤10s**, beat-density assert `median_visual_hold 3.5–5.0s / min_hold >= 2.5s / max_static_gap <= 10s`, roughly **60–90 visual beats per 7–8 minute video**. Build-not-cut still does not mean hold-still, and changes must still be **big** (hero-area movement — object/card/photo/number — not tiny label swaps; if a change would be invisible at thumbnail size, it does not count). Slow push-in alone does not count as a change.

### ASSET GRAMMAR LAW (copy the reference grammar exactly; assets always fresh)
- **Stock footage:** moving, ≥1080p source, watermark-free; full-bleed (100% frame, darkened, builds on top) or 50/50 split or large card (≥35%W). Never a small inset strip. Per chapter minimum: **3 moving-stock or large-photo treatments**; per 60s minimum **4 stock/photo assets**. Style 1 clip cap ≤6.5s/clip still applies; Style 2 stock background may live longer only while elements build over it every 3–5s (v9.8 readable pacing).
- **Stock photo:** source ≥1920px wide (assert), displayed **≥35% of frame width** (portrait card ≈35%W×71%H, landscape card ≥45%W) or full-bleed. Tiny 15%-of-frame photo cards are BANNED. White border + soft shadow + slight tilt on canvas; duotone/vignette full-bleed.
- **Company logo/icon:** official logo, **large** — list icons ≈80–90px, wall wordmarks 150–270px wide, hero mark ≥130px — in white tiles with shadow, landing **one by one (0.4–0.8s stagger) exactly on spoken names**. 52px logos are BANNED. Every company named in voice gets its logo on screen at that moment; per chapter, all named companies appear — and **only** spoken companies appear (v9.8 §4 spoken-company-only logo law + assert; comparison/list beats where every shown name is spoken are the sole exception).
- **Website/document screenshot:** real capture only, displayed as a large card (≥45%W) with slow pan/scroll and red highlight/stamp on the judgment word; capture ≥1440px wide, prefer 1920. Never fake cards.
- **Frame composition:** hero object/card **12–37% of frame area**; 3–8 element groups (usually ~5); empty area 35–55%; margins ≈5–6%W; bottom ~12%H reserved for subtitle (Style 2). Empty canvas with one small card + huge headline is BANNED — in the reference the **number/object is the biggest thing** (numbers 119–162px, Bangla headline ≈59px, hook punch ≤96px), text supports.
- Reference study is mandatory for Style 2: `References/TURAG_REFERENCE_LINKS.md` (links only — never commit reference videos/frames; grammar copied exactly, assets/headlines fresh).

### QUALITY / EXPORT LAW (Premiere-safe, re-encode-proof)
- **Bitrate floor:** master 1080p30 video bitrate **≥16 Mbps measured** (ffprobe after encode — assert, don't assume). CRF alone starves flat graphic frames (CRF16 gave 0.89 Mbps; even CRF13 gave only 8.1 Mbps), so encode with an ABR floor: `-b:v 20M -minrate 16M -maxrate 24M -bufsize 48M`, preset **slow** (medium only if slow is infeasible, and say so), `-g 60` keyint, H.264 High@L4.0, `yuv420p` **tv-range** (never `yuvj420p` full-range — Premiere range mismatch), bt709 tags, AAC 48kHz stereo 320k, `+faststart`, exact A/V parity.
- **No grain/noise patterns:** repeating-gradient paper grain, film grain, and micro-dust overlays that shimmer are BANNED as full-frame textures (they are the "ঝিরঝিরে" source and waste encoder bits). Paper feel comes from color/vignette/card shadows; any texture must be large-scale and static. Style 1 dust specks: keep sparse/large or drop.
- **Native-resolution sprites:** render frames at native **1920×1080 PNG** (never JPEG intermediates, never 1280-upscale). Stock source ≥1080p asserted per asset.
- **Download/preview versions:** never below **6–8 Mbps** video bitrate; anything smaller must be named/labeled **"PREVIEW ONLY — DO NOT UPLOAD"**. CRF34-style 0.12 Mbps downloads are BANNED.
- **Delivery naming:** the upload master is named `*_1080p30_UPLOAD.mp4` (or delivery message states in one bold line which file to upload to YouTube/Facebook and which is preview-only). Never deliver an "hq" file that is lower bitrate than the final.

---

## Mandatory Pre-Production Ritual (Run Before EVERY New Video)

NEVER start coding, animating, or rendering before completing ALL 6 steps:

1. **Style Selection First, Then Read the Picked Style's Guide:**
   - Run the Style Selection Ritual (Overview above): sample previews of Style 1 and Style 2 on the same spoken beat, user picks, then read that style's full guide — Style 1: this file + `Editing Style/STUDIO_STYLE_GUIDE.md` + clone/adapt `Editing Style/V9_Gold_Kinetic_Blueprint/`; Style 2: `Editing Style/Editorial_Decoded_Style/SHOT_BIBLE.md` (read first, cite S-codes in the beat plan) + `STYLE_GUIDE.md` + `ANIMATION_COOKBOOK.md` + `templates/` (same sprite/render engine family, different canvas/animation grammar).
2. **100% Untouched Raw Voiceover Policy & Listening Map (v9.2 CRITICAL MANDATE — NEVER PROCESS OR EDIT THE USER'S VOICE!):**
   - **STRICTLY FORBIDDEN ON VOICEOVER:** NEVER apply `afftdn` (noise reduction), `highpass`/EQ, `acompressor`, `dynaudnorm`, or `loudnorm` / dynamic filters to the user's raw voiceover (`Raw/*.wav`)! Any denoising/compression/loudnorm pass causes metallic FFT hissing ("শিস শিস") and quality loss on clean studio audio.
   - **ZERO UNSOLICITED AUDIO EDITS:** NEVER cut, trim, mute, or alter a single sample of the user's audio file UNLESS the user **explicitly** instructs a specific cut (e.g. *"৩৫–৪০ সেকেন্ড কেটে দাও"*). If the user did not ask to edit the audio, use the exact original audio 100% untouched from start to finish (if you ever hear a possible unintentional duplicate or glitch, report it / ask first — NEVER silently modify or filter the voice!).
   - To map exact sentence timings without touching the voice, run `silencedetect` on the **original untouched raw WAV** to split ~45s listening chunks (`c00.mp3..cNN.mp3`, purely for listening/timing only — NEVER used in final render!) and lock every visual beat to exact speech segments.
3. **Reference Alignment Check (`Approved Videos/` + `References/`):**
   - Anchor ALL future edits to `Approved Videos/V9_APPROVED_MASTER_ai-claude-curzon-hall-gold-kinetic.mp4` and `References/GOLD_STYLE_REF_F92180E3.mp4`.
   - Also check `References/` for any newly added user reference videos; inspect contact sheets via `read_file` and log any new techniques below.
4. **Proactively Source 100% Fresh SHARP Full-HD Media & Live Websites (Zero-Repeat):**
   - NEVER ask the user to find stock footage, photos, logos, or screenshots manually.
   - Download fresh, topic-specific, watermark-free **Full HD (`1920×1080` minimum source — assert per asset, v9.6)** stock videos, high-res real photos (`>= 1920px` wide), official SVG/PNG brand logos, and **real live ad-free website captures** via `capture_live_webs_v2.mjs` (prefer `1920` wide tall PNGs for smooth 30fps scrolling). Display sizes per the v9.6 Asset Grammar Law — large or not at all.
   - **Visually audit EVERY downloaded video, photo, and webpage capture via `read_file`** and reject any blurry, pixelated, watermarked, ad-cluttered, or off-topic asset before rendering.
   - **Zero-Repeat Ledger (v9.8 §2):** every frame gets its own separately-searched/downloaded or newly-authored asset (same person = a different photo every time); record name + hash + video/beat in the persistent asset ledger and pass the duplicate assert against this video and all previous videos before rendering. **Spoken-company-only logos (v9.8 §4):** beat logo list must match spoken names exactly.
5. **Verify Real Premium Bengali Fonts Load 100% (Base64 Embedded — NEVER `file:///` Fallback!):**
   - Exclusively use our verified Lipighor / Bangla Free Font studio pack in `Brand Kit/Fonts/`.
   - Always embed fonts via `data:font/woff2;base64,...` / `data:font/ttf;base64,...` in Chromium sprite scripts, use `mixText()` so English words auto-switch to `Poppins-Black`, enforce `letter-spacing: 0 !important;`, and assert `loaded === total` via `document.fonts.ready`.
6. **Pre-Render Visual Audit + v9.8 Asserts Before Full Render:**
   - Render 12–16 preview frames spanning ALL V9 scene archetypes (`gold_kinetic`, `broll_vid`, `broll_photo`, `live_web`, `gold_ring`, `gold_wipe`, `host_intro`, `gold_logos`, `gold_spotlight`, `gold_outro`) and visually inspect EVERY frame with `read_file` BEFORE launching the full multi-chunk render.
   - **Assert all of v9.8 (any fail = fix, do not render):** geometry audit frames (stroke on path, round cap unsquashed/unclipped, uniform scale only); zero-repeat ledger (no duplicate hash/name in-video or vs previous videos); transition plan (line wipes reveal, varied types, none twice in a row); spoken-company-only logo match per beat; label-overflow (every bar/chart label bbox inside its bar); readable pacing (`median_visual_hold 3.5–5.0s`, `min_hold >= 2.5s`, `max_static_gap <= 10s`).

---

## The Approved V9 Gold Kinetic Hybrid Architecture (Exact Default Formula)

Every video MUST follow this proven V9 hybrid rhythm & visual balance inside ONE cohesive Matte-Obsidian cinema universe:

| Archetype | Target Share | Visual Design & Purpose |
|---|---|---|
| **`gold_kinetic`** (Custom Motion Graphics) | **~34–38%** | Matte Obsidian `#0D0E11` + warm golden ambient radial glow + 36 drifting warm micro-dust specks + free-floating left-stage **Small-Over-Huge** Bengali typography (`CharuChandan` `44px` `#D8D4CC` lead-in over `Lipighor_AdorNoirritVR` `800` Bold white + `#F4C430` Gold OR `-2.6°` tilted `#DC2626` red tape) + **ONE bespoke minimalist right-stage animated visual metaphor** matching the exact sentence. |
| **`broll_vid`** (Full-HD Real Stock Video) | **~25–35%** | Full-bleed crisp 1080p watermark-free stock video (100% zero-repeat across ALL past & current videos, **brisk `<= 6.5s` max per single stock clip** + subtle studio cinema grade & `1.04x` flow) overlaid with a **smooth full-frame dark obsidian black veil (`~54%` center to `~70%` vignette — `References/Facebook.mp4` style)** and **bold CENTERED Lipighor + Poppins kinetic typography** (centered dark gold-bordered `CharuChandan` eyebrow pill + huge centered `Lipighor_AdorNoirritVR` 800 Bold headline with solid `#F4C430` gold slab or `-1.6°` `#DC2626` crimson slab — NEVER small bottom-left corner text!). |
| **`broll_photo`** (Real Documentary Photos) | **~13–16%** | High-res real documentary/editorial photographs (`>= 1400px` wide, 100% zero-repeat across ALL past & current videos) animated with silky floating-point `cv2.warpAffine` Ken Burns (`smooth_cover`, zero jitter), overlaid with the **same smooth full-frame dark obsidian veil + bold CENTERED Lipighor + Poppins kinetic typography (`Facebook.mp4` style)**! |
| **`live_web`** (Real Live Scrolling Websites) | **~7–10%** | Real live articles, newspapers, official company blogs, policies, and papers captured via headless Chromium CDP (ad/cookie banners stripped, `1440×2000`) and smoothly scrolled at 30fps via `smooth_web_scroll()` inside sleek dark cinema chrome with real domain badge — **NEVER fake HTML news cards!** |
| **Structural Showpieces** (`gold_ring`, `host_intro`, `gold_logos`, `gold_spotlight`, `gold_outro`) | **~8–10%** | Chapter reveals (`gold_ring`: expanding `#9A7D28` thin golden ring + bold gold index + white-squircle icon + huge white title preceded by fast `#F4C430` diagonal `gold_wipe`), original Labib Mahmud `host_intro`, white-squircle `gold_logos` cascade grid, 3-podium `gold_spotlight`, and branded `gold_outro`. |

### Exact Visual Tokens & Persistent Chrome (V9 Approved Spec)
- **Palette:** Matte Obsidian `#0D0E11` (ZERO generic CSS grid floors!), Gold `#F4C430`, Dim Gold Ring `#9A7D28`, Tilted Red Tape `#DC2626` (`rotate(-2.6deg)`, sharp `3px` corners, pure bold white text — NEVER rounded pills), Pure White `#FFFFFF`, Warm Off-White Lead-In `#D8D4CC`, Green Accent `#22C55E`.
- **Top Chrome (Throughout All Chapters):**
  - **Top-Left:** Compact `#F4C430` gold chapter badge (`#01/05` or `ভূমিকা`) + `54×54` pure-white rounded squircle icon tile (`2.5px` `#F4C430` border) + crisp chapter title (`32px` `AdorNoirrit` Bold).
  - **Top-Right:** Sleek horizontal segmented golden dash progress tracker advancing smoothly across the video's beats/chapters.
- **Pacing & Zero-Drift Sentence-Locked Audio Sync (v9.1 MANDATE):**
  - **NEVER estimate beat timestamps across 2–3 minute audio chunks!** Always split the cleaned voiceover at real `silencedetect` boundaries into **precision ~45-second listening chunks (`c00.mp3..cNN.mp3`)** paired with an exact `segment_map.txt` (`S001..SNNN` start/end timestamps) and map EVERY beat directly to the exact speech segment (`S_start`).
  - **Pre-Cut Lead (`-0.12s`) & Snappy Entrance (`0.26s`):** Start every visual cut **`0.10–0.15s` BEFORE** the first spoken syllable (inside the natural breath silence) and bring kinetic text/visuals to full clarity within `0.26–0.32s` so visuals NEVER arrive after the matching spoken sentence!
  - **MANDATORY WORD-TIMED ALIGNMENT VERIFICATION (v9.3 — NEVER SKIP):** A silence-based `Sxxx` guess is NOT proof of sync. Before rendering you MUST verify every beat's caption against the words actually spoken at that time (procedure in the v9.3 log entry below). A beat whose caption does not match its spoken segment MUST be moved to the segment where its first matching word is spoken, and chapter rings always start `2.0s` before the fixed start of the next beat.
  - Crisp, fresh visual beats matching every narrative clause (**v9.8 Readable Pacing: scene avg 6–10s, build/change every 3–5s, min hold ≥2.5s, max static ≤10s, ~60–90 visual beats per 7–8 minutes, pre-render beat-density assert — replacing the cancelled v9.6 2–3s/≥110-beat numbers**; hooks & kinetic punches still land fast but every settled composition holds ≥2.5s so it can be read, alternating cleanly between `broll_vid`, `gold_kinetic`, `broll_photo`, and `live_web` so viewers NEVER hit monotony).
  - **Major Section Transitions:** Fast **Diagonal Solid Gold `#F4C430` Parallelogram Whip-Wipe** (`gold_wipe`, `skewX(-15deg)`, `~0.35s`) into expanding `gold_ring` chapter cards; between individual beats, **varied CapCut-style transitions** (v9.8 §3: line/edge wipe that reveals the new frame behind the advancing line, slide/push, fade/dissolve, zoom, mask reveal) chosen to fit the beat — **never the same transition twice in a row**, and a line/mark never rises alone without revealing the next frame.
- **Brand Logo Staging:** Mount EVERY official brand SVG/PNG inside a crisp pure-white rounded squircle (`border-radius: 22%`) with thin `#F4C430` golden rim and subtle warm back-glow.

---

## Permanently Banned "AI-Look" Patterns (NEVER Use Again!)
1. **BANNED — Generic Tailwind / SaaS Rounded Dark Cards:** NEVER build 3-column bento cards with thin colored top borders and rounded `০১/০২/০৩` number pills, rounded pill eyebrows, rounded left-bar bottom chips, or nested dark dashboard boxes.
2. **BANNED — Fake News / Article Mockup Cards:** Whenever a real article, newspaper, blog, or webpage exists online, ALWAYS capture the real live page via Chromium CDP (`live_web`) instead of fabricating a fake HTML news card.
3. **BANNED — Ugly Skinny 3-Column Vertical Stock Strips (`636×1080`):** NEVER cram 3 vertically cropped portrait videos side-by-side slicing subjects or colliding with pills.
4. **BANNED — V8 Cream / Dark-Green / Lime Boxy Slides & Persistent Bottom Subtitle Bars (Style 1):** NEVER revert to the cream `#F2EEE3` / dark-green / lime presentation-slide look or add a persistent black bottom subtitle bar unless explicitly requested. (Style 2's cream *paper* canvas and one-line white subtitle are a different, deliberate system — allowed only inside Style 2, never as boxy slides.)
5. **BANNED — Generic Google / Windows System Bengali Fonts:** NEVER use `Hind Siliguri`, `Noto Sans Bengali`, or Windows fallback `Nirmala UI`.
6. **BANNED — ANY Cross-Video Graphic Reuse, Internal Visual Repetition, Blurry Stock, Recycled Media, Heavy Drop Shadows, or Crude Coded Drawings:**
   - **STRICT 100% UNIQUE PER-VIDEO GRAPHICS LAW (PERMANENT USER MANDATE):** NEVER copy, clone, or reuse ANY custom graphic, right-stage SVG visual metaphor (e.g. cracked padlock, shield silhouette, clock box, comparison box), or visual composition from ANY previous video! Every single video MUST have **brand-new, freshly authored, topic-unique graphics** AND zero internal repetition (`assert len(used_viz) == len(set(used_viz))`).
   - Enforce razor-sharp HD (`1080p+`), 100% zero-repeat fresh media across ALL past and current videos (`assert len(used) == len(set(used))` + perceptual dHash DB check against all prior folders), zero heavy muddy CSS halos, and zero programmer-drawn SVG people/vehicles/drones.
7. **BANNED — Small Bottom-Corner Text on Raw Un-Darkened Stock Footage:** Always apply the full-frame dark atmospheric black overlay (`~54–70%`) with **centered bold Lipighor + Poppins typography** (`References/Facebook.mp4` style) on every stock video and stock photo scene!
8. **BANNED — v9.8 Defects (2026-12-27):** squashed/clipped round caps or off-path strokes from non-uniform scaling; ANY repeated stock/photo/person image/AI-made screen within or across videos (ledger assert); a red/coloured line that rises alone without wiping in the next frame, or the same transition twice in a row; logos of companies not spoken in that beat; bar/chart labels overflowing their bar; frames held <2.5s so they cannot be read (cancelled v9.6 2–3s-change pressure).
9. **BANNED — ANY Voiceover Audio Processing, Denoising, Compression, Loudnorm, or Unsolicited Cuts (v9.2 PERMANENT LAW):** NEVER run `afftdn`, `highpass`, `acompressor`, `loudnorm`, or any filter on the user's raw voiceover, and NEVER cut/modify the user's audio unless explicitly instructed by the user!

---

## Permanent Premium Bengali Font Pack (`Brand Kit/Fonts/`)
Visual specimen: `Brand Kit/Fonts/FONT_SPECIMEN_PREVIEW.png` (also copied in `tools/remotion/public/fonts/`).

| Role | Exact Font File | Usage |
|---|---|---|
| **Primary Hero Display & Body (Variable 300–900)** | **`Lipighor_AdorNoirritVR.woff2`** | Main bold Bengali headlines, chapter titles, lower-thirds (`weight: 800`, razor-sharp conjuncts) |
| **Artistic Small Lead-In Line** | **`CharuChandan-Regular.ttf`** | Expressive small calligraphic lead-in (`44px`, `#D8D4CC`) above huge hero punch words |
| **Ultra-Bold Impact / Thumbnails** | **`Lipighor_AlinurSangbadpatra2.woff2`** | Heavy editorial/viral thumbnail display headlines |
| **Secondary Verified Lipighor Options** | `Lipighor_AlinurTumatul.woff2`, `Lipighor_AlinurKurigram.woff2`, `Lipighor_PurnoPran.woff2`, `CharuChandan-Bold.ttf`, `Boshonto-Bold.ttf` | Approved Unicode Lipighor/Bangla Free Font alternatives |
| **English Tech / Brand Words & Numbers** | **`Poppins-Black.ttf`**, **`Poppins-ExtraBold.ttf`**, **`Poppins-Bold.ttf`** | Auto-wrapped on ASCII English words via `mixText()` for seamless mixed Bengali-English typography |

---

## Original Bespoke Labib Mahmud Host Intro (`host_intro`)
- Portrait asset: `Brand Kit/labib_mahmud_portrait.jpg` cleanly circular-masked inside a crisp glowing `#F4C430` golden ring on `#0D0E11` matte obsidian (NEVER copy-paste `Video_Project_7.mp4` verbatim).
- Pairs warm golden radial glow + small-over-huge `CharuChandan` + `Lipighor_AdorNoirritVR` typography (`আসসালামু আলাইকুম` / `আমি লাবিব মাহমুদ`) + clean minimal kinetic bio lines + animated `FOLLOW` cue synced to his spoken CTA.

---

## Real Pro Sound Effects (`sound effect\`) & Untouched-Voice Audio Mix (v9.2)
- **CRITICAL RAW VOICE PASSTHROUGH RULE:** Keep the user's exact provided raw audio (`Raw/*.wav`) **100% UNTOUCHED** — ZERO `afftdn`, ZERO `highpass`/EQ, ZERO `acompressor`, ZERO `loudnorm` on the voiceover, and ZERO cuts unless explicitly instructed by the user! Only resample cleanly (`aresample=resampler=soxr`, 48 kHz stereo PCM, unity `0 dB` gain) when mixing with background music & SFX so the user's original voice clarity is preserved 100% losslessly with zero hissing ("শিস শিস").
- **MANDATORY SFX SOURCE:** Exclusively load real studio WAVs from **`c:\Users\user\Desktop\videos\sound effect\`** mapped strictly 1-to-1 to visual events (ZERO random filler SFX!):
  - `gold_wipe` → `01_whoosh_swipe/02_whoosh_fast.wav` (`-16.5 dB`, `t0 - 0.10s`)
  - `gold_ring` → `05_impact_hit/48_bass_hit.wav` (`-17.0 dB`, `t0 + 0.06s`)
  - `host_intro` → `11_story_outro/99_outro_chime.wav` (`-17.5 dB`) + `A_friendly_social-me_#3-1794677049130.wav` (`-18.0 dB` on CTA)
  - `gold_logos` / `gold_spotlight` → `04_text_title/37_text_pop.wav` (`-19 to -20 dB`, staggered per reveal)
  - `live_web` → `06_object_motion/64_paper_slide.wav` (`-19.0 dB`)
  - `gold_kinetic` (`hl="red"`) → `05_impact_hit/47_thud_soft.wav` (`-19.0 dB`); (`hl="gold"`) → `03_ui_click_pop/23_click_soft.wav` (`-21.5 dB`)
  - `gold_outro` → `11_story_outro/99_outro_chime.wav` (`-17.0 dB`)
- **Gentle Balance Underneath Untouched Voice:** Layer subtle dark-investigative ambient underscore and visual-synced studio SFX gently **below the untouched raw voice** (sidechain-duck ONLY the background music track using the raw voice as sidechain trigger — NEVER run any compressor/filter on the voice track itself! Mix with `amix=inputs=3:duration=first:normalize=0` and verify zero clipping `TP <= -1.0 dBTP` by adjusting ONLY music/SFX volume if needed — NEVER applying `loudnorm` to the voice!).
- **Video & Transparent Audio Export Standard (v9.6 bitrate floor):** `1920×1080`, `30 fps`, `H.264 (High@L4.0, yuv420p tv-range, bt709)`, **measured video bitrate ≥16 Mbps** via ABR floor (`-b:v 20M -minrate 16M -maxrate 24M -bufsize 48M`, preset slow, `-g 60` — CRF alone starves flat frames and is banned as the only rate control), native-1920 PNG sprite frames (no JPEG intermediates, no upscale), no full-frame grain/noise textures, high-bitrate transparent **`AAC 48 kHz Stereo (320k)`**, `+faststart`, exact audio/video duration parity. Download versions ≥6–8 Mbps or labeled PREVIEW ONLY; upload master named `*_UPLOAD.mp4`.

---

## Signature High-CTR Thumbnail Standard — Editorial Collage (v9.4, 2026-12-25)
- **DEFAULT THUMBNAIL STYLE (user mandate 2026-12-25):** editorial-collage thumbnails in the spirit of Turag Decodes (@turagdecodes) — inspired by that channel's grammar, **never an exact or recognizable copy** of any single thumbnail; always Labib's own branding and topic imagery.
- **Canvas:** warm cream paper background (`#F3EDE0`, subtle paper grain/vignette), thin top category line (`LABIB MAHMUD • AI • BANGLADESH` style, Poppins, letterspaced, red bullet separators), sepia/grayscale city-street strip along the bottom edge (~110px, torn/irregular top edge).
- **Headline (left, default Variant A layout):** huge 2-line Bengali question hook, **3–6 words max**, Base64-embedded `Lipighor_AlinurSangbadpatra2.woff2`, near-black `#141414` with **one key phrase in signal red `#E8321E`**; English tech words in `Poppins-Black`. Below it a slightly rotated (`-2°`) red tape label with a short English/Bangla sub-hook (white Poppins, hard offset shadow), then official brand logos of the major companies discussed in white rounded squares with black border + hard shadow.
- **Subject (right):** one large topic photo/object inside a bold **red circle** (`#E8321E` ring, cream inner border, soft shadow) occupying the right ~40% — fresh, topic-specific, zero-repeat like all other media. Small rotated price-tag/badge accent with a short Bangla hook (e.g. `বাংলাদেশ কতটা রেডি?`) overlapping the circle edge; halftone dot accents allowed.
- **NEVER put Labib's own photo/portrait in thumbnails** (explicit user instruction 2026-12-25 — no host cutout, no host circle; portrait remains only for in-video `host_intro`/`gold_outro`). The old torn-paper portrait thumbnail (`Brand Kit/labib_thumbnail_style_ref.jpg`) is retired as default; use only if the user explicitly asks.
- **Approved example:** 2026-12-25 AI-future video Variant A (`AI কি বদলে দেবে ভবিষ্যৎ?` + `AI FUTURE EXPLAINED` tape + OpenAI/Google/Microsoft logos + robot in red circle + Dhaka street strip), user-picked over Variant B. Make 2 variants when unsure, let the user pick, then lock the pick.

---

## Learned Visual & Motion Techniques Log (Continuously Updated)
- **2026-12-27 (v9.8 GEOMETRY / ZERO-REPEAT LEDGER / TRANSITION GRAMMAR / SPOKEN-ONLY LOGO / LABEL OVERFLOW / READABLE PACING — Direct User Complaint):**
  - *USER COMPLAINT*: (1) arc/rainbow stroke left its path and the round cap looked squashed; (2) the same stock footage, stock images, person photos and AI-made frames/screens repeated inside one video and across videos; (3) a red line rose by itself and ended without revealing a new frame, and the same transition was used everywhere; (4) logos of companies not being spoken about appeared; (5) bar/chart labels spilled outside their bars; (6) frames changed too fast to read/see — "frame আসতে না আসতেই চলে যায়" — so the v9.6 2–3s-change pressure itself was wrong.
  - *PERMANENT RULE*: v9.8 laws §1–§6 above (both styles, all asserted pre-render): geometry assert (stroke on path, uniform scale only — no `scaleX != scaleY`/`preserveAspectRatio="none"`, cap padding ≥ stroke-width/2+2px, start/mid/end audit frames); zero-repeat ledger (every frame its own searched/downloaded or newly-made asset, same person = different photo each time, persistent name+hash+video ledger, duplicate hash/name assert vs this and all previous videos); transition grammar (line = wipe edge revealing new frame/erasing old, varied CapCut-style wipe/slide-push/fade-dissolve/zoom/mask-reveal fitted to the beat, never same transition twice in a row); spoken-company-only logos (sole exception: comparison/list beat where every shown name is spoken; per-beat logo-vs-spoken-name assert); label-overflow assert (measure label, fit inside bar with padding, bbox-inside-bar assert incl. mid-grow); readable pacing REPLACING v9.6 numbers (scene avg 6–10s, build/change every 3–5s, min hold ≥2.5s, max static ≤10s, median hold 3.5–5.0s, ~60–90 beats per 7–8 min). v9.6 asset-grammar/quality and v9.7 Shot Bible laws unchanged.
- **2026-12-25 night (v9.7 STYLE 2 SHOT BIBLE — Direct User Mandate):**
  - *USER ORDER*: still not satisfied with the Style 2 proof samples; supplied two reference videos and ordered exact copy-grammar — when Style 2 is selected, build exactly like those videos (moving stock, company icons/logos, real-time animation, objects, all large/beautiful/voice-locked); simplifying in our own way is banned. Limit: never their footage/frames/assets/text — grammar measured, assets fresh from free sources.
  - *MEASURED*: Video 1 (509s) 52 template-segments/14 templates, graphic ~62%/moving stock ~24%/photo ~14%, cream `#F6F2EA`, green `#104A3F`, signal red `#FA3E1A`, electric blue `#2A36FE` AI-only, sans headline, no chapter pill. Video 2 (577s) 63 scenes/23 templates, graphic 53.6%/stock plate 33.4%/photo 13%, document exhibit most-used (×10), isometric metaphor ×5, cream `#EDE7DA`, navy `#0D121B`, red-orange `#F05030`, blue=closed/red=open-danger/green=permitted semantic law, serif display headline + mono kicker + chapter pill ~90% of scenes, entrance fade+rise 0.35–0.6s, logo stagger voice-locked 1.0–1.3s, count-up 1.2–1.6s ease-out, red-edge wipe ~0.5s. Scene mean 9–10s but builds inside (change every 2–3s) — reconciles build-not-cut with the v9.6 pacing law.
  - *PERMANENT RULE*: `Editing Style/Editorial_Decoded_Style/SHOT_BIBLE.md` (23 templates S01–S23 with buildable recipes + decision table + pre-render assert checklist) is the Style 2 law; beat plans cite S-codes; HTML starters in `templates/`; serif+chapter-pill+mono-kicker default, sans variant documented; Playfair/Inter/IBM Plex Mono (OFL) added to `Brand Kit/Fonts/editorial/`. Proof frames on AI-kando Part 1 beats (S01 hook, S09 Grok document, S14 Google $1B, S20 verdict) rendered for user judgment.
- **2026-12-25 night (v9.6 PACING + ASSET GRAMMAR + BITRATE-FLOOR QUALITY — Direct User Complaint):**
  - *USER COMPLAINT*: Style 2 did not match the Turag Decodes reference — company icons/stock footage/stock images were not used as beautifully/large as the reference, one frame held far too long (reference changes frame every 3–5s), and even after Premiere Pro HD conversion the video looked blurry/"ঝিরঝিরে" low-quality, hurting retention. User ordered: copy the reference grammar exactly for now (fresh assets), fix pacing, fix quality, update the skill on GitHub.
  - *MEASURED*: reference change-episodes every 2.8–3.5s median, longest in-body static gap ≈5.5s, 1–2% of runtime in >5s gaps; our Style 2 delivery 5.0s median, 11.0s longest gap, 28.3% in >5s gaps, 54 beats/777s. Quality: final encode 0.89 Mbps (CRF16 veryfast, keyint 250, yuvj420p), download 0.12 Mbps, JPEG-q93 sprite frames, repeating-gradient grain stripes, photo cards 15.5% of frame, logos 52px — despite 1920px sources and native-1080p frames.
  - *PERMANENT RULE*: v9.6 Pacing / Asset Grammar / Quality Laws above (numeric, asserted pre-render and post-encode). Reference links + measured grammar in `References/TURAG_REFERENCE_LINKS.md`; reference videos never committed (copyright).
- **2026-12-25 (v9.5 STYLE 2 "EDITORIAL DECODED" + STYLE SELECTION RITUAL — Direct User Mandate):**
  - User had four Turag Decodes videos frame-analyzed (build-not-cut canvas scenes 10–40s, three-canvas color code, physical data-viz with voice-locked count-ups, logo walls landing on spoken names, document cards, stamp verdicts, ease-out restraint) and ordered it added as **Style 2** beside Style 1 — Style 1 must never be removed. New workflow: on every new audio, present sample previews of both styles on the same spoken beat and let the user pick before any full render (skip only if the user already named a style). Spec: `Editing Style/Editorial_Decoded_Style/STYLE_GUIDE.md` + `ANIMATION_COOKBOOK.md`; samples in `References/style-samples/`. Grammar learned, assets/frames never copied.
- **2026-12-25 (v9.4 EDITORIAL-COLLAGE THUMBNAIL + NO HOST PHOTO — Direct User Mandate):**
  - User picked Turag Decodes-style editorial thumbnails (cream paper, huge black/red Bangla question headline, red tape label, red-circle subject photo, top category line, sepia city strip) as the new default — inspired-by, never copied — and explicitly banned his own photo/portrait from thumbnails. Variant A layout (headline left, subject right) approved on the AI-future video. Full spec in the Thumbnail Standard section above.
- **2026-12-23 (v9.3 WORD-TIMED VOICE-TO-FRAME LOCK — Direct User Mandate):**
  - *PROBLEM SEEN IN EXPORT*: Many scenes appeared before or after the sentence they belong to (screen changes while a different sentence is still being spoken, or the matching line is already over). Cause: beat `Sxxx` numbers were picked by guessing inside 28s transcript slices, so a beat was often locked to the wrong speech segment (the hook was ~4–8s early, and some later beats were off by 1–3s).
  - *PERMANENT RULE*: Every beat's caption MUST match the spoken words at the exact time that beat appears. Never rely on slice-level timestamps for the final timeline.
  - *REQUIRED PROCEDURE (run for every video before audio/render):*
    1. Run faster-whisper (`base`, `language="bn"`, `word_timestamps=True`, Latin-script `initial_prompt`, `condition_on_previous_text=False`) on each ~45s `cNN.mp3` chunk (3 parallel workers) → save word lists with global times (`word.start + chunk_offset`).
    2. Assign words to the `silencedetect` segments (`segment_map.json`) and print every beat's caption next to the spoken text of the segments within ±9s.
    3. Check every beat: does the first spoken line of the caption (or its key words) occur in the segment at the beat's start? If yes keep `S_start - 0.12`. If the caption's line is spoken later/earlier, move the beat to the exact word/segment where it is spoken (a beat spanning two segments starts at the first one). If one long segment holds two beats, give the second beat the word-level start of its phrase.
    4. Chapter rings (`gold_ring`) always start `2.0s` before the corrected start of the next beat and end exactly where it starts.
    5. Store the fixes in an overrides file (`{beat_id: new_start}`), apply it in the timeline builder, then confirm with the audit (no duplicate assets, broll_vid ≤ 6.55s, no beat < 1.4s) and read the sync report once more.
    6. Spot-check 3–4 pairs (caption vs spoken line) on the final MP4 before delivery.
  - *WARNING*: faster-whisper `base` with a Bengali-script prompt returns garbage; use the Latin phonetic prompt. Some segments still decode badly (other scripts) — for those rely on the earlier transcript text + neighbouring confident beats, never leave a beat on a segment whose words contradict its caption.
- **2026-12-13 (v9.2 100% UNTOUCHED RAW VOICE FIDELITY LAW — Direct User Mandate):**
  - *CRITICAL AUDIO LESSON*: Running `afftdn` (FFT denoiser), `highpass`, `acompressor`, and `loudnorm` on the user's already-clean raw WAV voiceover caused audible hissing ("শিস শিস") and degraded voice clarity.
  - *PERMANENT RULE*: **NEVER process, filter, denoise, compress, EQ, or loudnorm the user's raw voiceover!** Use the user's exact provided audio 100% untouched (clean `soxr` resample to 48 kHz stereo PCM only when mixing, `0 dB` unity voice, adjust ONLY soft ducked music & SFX levels underneath, export at transparent `AAC 320k`), and **NEVER cut or edit any part of the user's audio unless the user explicitly instructs a specific cut!**
- **2026-12-13 (v9.1 ZERO-DRIFT SENTENCE-LOCKED SYNC & 0.12s PRE-CUT RULE — Direct User Mandate):**
  - *FIXING LATE VISUALS*: User reported that some screens/text appeared AFTER the matching spoken sentence finished when timestamps were estimated across long 150s chunks.
  - *PERMANENT RULE*: Split every voiceover into ~45s silence-aligned listening chunks (`segment_map.txt`), map every single beat 1-to-1 to exact `Sxxx` speech-segment start timestamps, apply a **`-0.12s` editorial pre-cut** inside the breath silence BEFORE the first spoken syllable, tighten kinetic entrances to **`0.26–0.32s`**, and spot-check exact A/V sync pairs (frame + spoken line) directly on the final exported MP4 before delivery!
- **2026-12-13 (v9.0 `References/Facebook.mp4` CENTERED DARK-OVERLAY B-ROLL + 100% UNIQUE PER-VIDEO GRAPHICS LAW — Direct User Mandate):**
  - *CENTERED DARK-VEIL STOCK FOOTAGE & PHOTO STANDARD*: On ALL `broll_vid` and `broll_photo` scenes, replace bottom-left corner captions with a **smooth full-frame dark obsidian overlay (`~54%` center to `~70%` vignette)** + **bold CENTERED Lipighor + Poppins kinetic typography** (centered gold-bordered `CharuChandan` eyebrow pill over huge centered `Lipighor_AdorNoirritVR` 800 Bold headline with `#F4C430` solid gold slab / `#DC2626` crimson slab, matching `References/Facebook.mp4` while preserving our Lipighor studio fonts!).
  - *100% ZERO-GRAPHIC-REUSE ACROSS VIDEOS*: User spotted a reused cracked-padlock graphic between V9 and V10 and mandated that **NO custom graphic, animation, SVG diagram, or stock clip may EVER be reused from an earlier video (or repeated inside the same video)**. Enforced programmatically (`assert len(used_viz) == len(set(used_viz))` + cross-video audit against previous projects before rendering).
- **2026-12-12 (v8.1 META RIGHTS MANAGER ANTI-FALSE-CLAIM PROTECTION FOR FREE STOCK B-ROLL):**
  - *LESSON FROM FACEBOOK UPLOAD*: A single `10.35s` uninterrupted Mixkit stock video clip (`b101`) triggered a false-positive Facebook Rights Manager ownership link from a TV broadcast show that used the same free Mixkit clip (`11:04–11:14`), while ALL 35 shorter clips had zero claims.
  - *PERMANENT RULE*: Keep every individual `broll_vid` stock clip brisk (**`<= 6.5s` max per continuous stock clip** — split longer stretches into two distinct clips or swap to `broll_photo`/`gold_kinetic`/`live_web`) and apply consistent subtle studio dark-cinema color grading + `1.04x` B-roll flow in `v9_render.py` so shared royalty-free stock clips never trigger automated TV-show false claims!
- **2026-12-12 (v8.0 V9 APPROVED MASTER PERMANENT HOUSE STYLE LOCK + TTS GLITCH AUDIT):**
  - *USER SIGNED OFF ON V9 GOLD KINETIC*: User enthusiastically approved `ai-claude-curzon-hall-gold-kinetic_12m33s_1080p30_final.mp4` and explicitly mandated that **ALL future videos** follow its exact hybrid style (custom Matte-Obsidian Gold Kinetic motion graphics + full-bleed Full-HD zero-repeat stock videos + real documentary photos + real ad-free live scrolling websites + diagonal gold whip-wipes + golden chapter rings + Lipighor typography + visual-synced `sound effect/` audio mix).
  - *ARCHIVED PERMANENTLY*: Saved master video to `Approved Videos/V9_APPROVED_MASTER_ai-claude-curzon-hall-gold-kinetic.mp4` and reusable engine scripts (`v9_sprites.mjs`, `v9_render.py`, `v9_audio.py`, `capture_live_webs_v2.mjs`) to `Editing Style/V9_Gold_Kinetic_Blueprint/`.
  - *NEW VOICEOVER HYGIENE RULE*: Always audit the raw TTS voiceover start (`00:00–00:05`) and chapter pauses for accidental spoken stage-direction tags (such as `"উত্তেজিত"`, `"সিরিয়াস"`, `"excited"`) and surgically cut them cleanly BEFORE finalizing the render!
- **2026-12-11 (v7.1 REAL LIVE WEBSITE SCREENSHOTS & SCROLLING SCREEN RECORDINGS):**
  - Never build fake HTML "news card" boxes when a real article/website exists online; capture clean live Chromium tall PNGs via `capture_live_webs_v2.mjs` and animate silky 30fps scrolls via `smooth_web_scroll()`.
- **2026-12-11 (v7.0 GOLD STANDARD LOCK & BASE64 LIPIGHOR FONTS):**
  - Permanently retired `Hind Siliguri` / `Noto Sans Bengali`, fixed Chromium `about:blank` `file:///` font-fallback bug via Base64 `data:` URI embedding of `Lipighor_AdorNoirritVR.woff2`, `CharuChandan-Regular.ttf`, `Lipighor_AlinurSangbadpatra2.woff2`, and `Poppins-Black.ttf`; banned generic Tailwind dark cards and skinny 3-column vertical strips.
- **2026-12-11 (v4–v6 FOUNDATIONS):**
  - Permanently banned V8 cream/subtitle-bar slides; enforced 100% zero-repeat media assertion (`assert len(used) == len(set(used))`), floating-point `cv2.warpAffine` jitter-free Ken Burns, and real studio WAVs exclusively from `sound effect/`.
