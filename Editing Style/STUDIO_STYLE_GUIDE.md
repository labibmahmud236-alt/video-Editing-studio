# Labib Video Studio — Living Editing Style Guide (v10.0 — Style 3 Live Motion Graphics over Scene Background + 3-style ritual (2027-01-01); v9.9 — Surgical-Fix Law + Original Pacing Restored (v9.8 Readable-Pacing Merge Cancelled) + Geometry/Arc-Alignment/Ledger/Transition/Spoken-Logo/Label-Overflow Asserts + Asset-Grammar/Bitrate-Floor Laws + Untouched Raw Voice + Zero-Drift Sync + Centered Dark-Veil B-Roll + 100% Unique Graphics)

This guide defines **Style 1 (V9 Gold Kinetic)**. Since v9.5 (2026-12-25) the studio has selectable house styles: Style 1 below, **Style 2 — Editorial Decoded** (`Editorial_Decoded_Style/SHOT_BIBLE.md` v9.7 law + `STYLE_GUIDE.md` + `ANIMATION_COOKBOOK.md` + `templates/`), and since v10.0 (2027-01-01) **Style 3 — Live Motion Graphics over Scene Background** (`Style3_Motion_Graphics/STYLE_GUIDE.md` + `ANIMATION_COOKBOOK.md`). On every new audio the agent first extracts the full script + timeline, then presents sample previews of all three styles on the same spoken beat (`References/style-samples/`), the user picks one, and the whole video is made in that style only (skip samples if the user pre-specifies a style). Common laws (untouched voice, word-timed sync, zero-repeat ledger media, thumbnail standard, export, and the **v9.9 laws**: geometry/arc-alignment assert, zero-repeat ledger, varied wipe-reveal transitions, spoken-company-only logos, label-overflow assert, original pacing restored (v9.8 readable-pacing merge cancelled), surgical-fix law — full text in SKILL.md v9.9 §1–§7) bind all three. This guide works alongside:
- **Permanent Agent Skill:** [SKILL.md](file:///c:/Users/user/Desktop/videos/.agents/skills/labib-video-studio/SKILL.md)
- **#1 Approved Master Benchmark Video (User Signed Off):** [V9_APPROVED_MASTER_ai-claude-curzon-hall-gold-kinetic.mp4](file:///c:/Users/user/Desktop/videos/Approved%20Videos/V9_APPROVED_MASTER_ai-claude-curzon-hall-gold-kinetic.mp4)
- **Reusable Engine Blueprint Scripts:** [V9_Gold_Kinetic_Blueprint/README.md](file:///c:/Users/user/Desktop/videos/Editing%20Style/V9_Gold_Kinetic_Blueprint/README.md)
- **Foundational Graphic Style Reference:** [GOLD_STYLE_REF_F92180E3.mp4](file:///c:/Users/user/Desktop/videos/References/GOLD_STYLE_REF_F92180E3.mp4)

---

## Default Master Formula: The V9 Gold Kinetic Hybrid Style

Every future video MUST replicate the exact look, pacing, visual mix, motion language, and audio finish of **`V9_APPROVED_MASTER_ai-claude-curzon-hall-gold-kinetic.mp4`** (with 100% fresh topic-specific assets per video):

### 1. Visual Mix Ratio (Proven High-Retention Balance — Zero Monotony)
- **`~34–38%` Custom Gold Kinetic Motion Graphics (`gold_kinetic`):**
  - Deep Matte Obsidian canvas (`#0D0E11`, ZERO generic CSS grid floors!) + warm golden ambient radial glow (`rgba(244, 196, 48, 0.09)`) + 36 softly drifting warm micro-dust particles.
  - **Left-Stage Free-Floating Small-Over-Huge Typography (NO Card Box Around Text!):**
    - Small expressive lead-in (`44px`, `#D8D4CC`) in **`CharuChandan-Regular.ttf`**.
    - Huge bold punchline (`78–82px` auto-fit) in **`Lipighor_AdorNoirritVR.woff2` (`800` Bold)** + **`Poppins-Black.ttf`** automatically wrapped on English tech/brand words (`mixText()`), pairing pure white `#FFFFFF` with **Warm Gold `#F4C430`** OR a **`-2.6°` tilted solid crimson-red highlight tape (`#DC2626`, sharp `3px` corners, pure white bold text)**.
  - **Right-Stage Focused Bespoke Visual Metaphor:** ONE clean, custom animated SVG/HTML metaphor directly illustrating that exact sentence (alert pulse, golden eye, cracked lock, numbered steps, clean prompt bar, clock/date frame, shield, device trio, etc. — NEVER generic rounded SaaS boxes!).
- **`~25–35%` Full-Bleed Sharp Full-HD Stock Footage (`broll_vid`) — `References/Facebook.mp4` Centered Dark-Overlay Style:**
  - Razor-sharp `1920×1080` watermark-free real stock videos (100% zero-repeat across ALL past & current videos, kept brisk at **`<= 6.5s` max per single stock clip** with subtle studio cinema grade + `1.04x` B-roll flow).
  - Apply a **smooth full-frame dark obsidian overlay (`~54%` center to `~70%` edge vignette)** and place **bold CENTERED Lipighor + Poppins kinetic typography right in the middle of the screen** (centered dark gold-bordered `CharuChandan` eyebrow pill above huge centered `Lipighor_AdorNoirritVR` 800 Bold hero text with solid `#F4C430` gold highlight slab or `-1.6°` `#DC2626` crimson slab — NEVER small corner captions!).
- **`~13–16%` High-Res Real Documentary Photographs (`broll_photo`) — Same Centered Dark-Overlay Style:**
  - Real high-resolution photos (`>= 1400px` wide, 100% zero-repeat across ALL past & current videos), animated with silky floating-point `cv2.warpAffine(..., flags=cv2.INTER_LINEAR)` Ken Burns motion (`smooth_cover`, zero jitter) + the **exact same full-frame dark obsidian overlay + centered bold Lipighor + Poppins typography**!
- **`~7–10%` Real Ad-Free Live Scrolling Websites (`live_web`):**
  - Whenever ANY real newspaper, article, company blog, policy page, or paper is cited, NEVER fake an HTML news card — ALWAYS open the real live URL in headless Chromium CDP (`capture_live_webs_v2.mjs`), strip cookie banners/ads cleanly, capture a tall `1440×2000` PNG, and render a silky 30fps scroll (`smooth_web_scroll()`) inside sleek cinema chrome with real domain badge.
- **`~8–10%` Signature Structural Showpieces:**
  - **Chapter Reveals (`gold_ring` + `gold_wipe`):** Fast **Diagonal Solid Gold `#F4C430` Parallelogram Whip-Wipe** transitioning into an **expanding thin `#9A7D28` golden concentric ring** + bold gold chapter index (`১ নম্বর`, `২ নম্বর`...) + huge white chapter headline + glowing pure-white rounded squircle (`2.5px` gold rim) icon tile.
  - **Original Labib Mahmud Host Intro (`host_intro`):** Circular portrait (`Brand Kit/labib_mahmud_portrait.jpg`) inside a glowing `#F4C430` ring on `#0D0E11` obsidian + clean minimal kinetic bio + synced `FOLLOW` cue.
  - **Brand Logo Cascade (`gold_logos`), 3-Podium Spotlight (`gold_spotlight`), & Branded Outro (`gold_outro`).**


### v9.9 Laws (2026-12-27 — both styles, asserted pre-render; full text SKILL.md v9.9 §1–§7)
1. **Geometry assert:** arc/rainbow/line/path stroke stays on its path; round cap never squashed (uniform scale only — no `scaleX != scaleY`, no `preserveAspectRatio="none"`) and never clipped (padding ≥ stroke-width/2+2px); start/mid/end frame audit before render.
2. **Zero-repeat ledger:** stock footage/image, person photos, AI-made frames/screens never repeat within a video or across videos; every frame gets its own searched/downloaded or newly-made asset (same person = a different photo every time); persistent ledger (name+hash+which video), pre-render duplicate hash/name assert — duplicate = fail.
3. **Transition grammar:** a red/coloured line never rises alone and ends — it is a wipe edge revealing the new frame behind it as it advances, erasing the old; varied CapCut-style transitions (wipe, slide/push, fade/dissolve, zoom, mask reveal) fitted to the beat, never the same transition twice in a row.
4. **Spoken-company-only logos:** only the logo/photo of the company/subject being spoken about; another company's logo never appears; sole exception: comparison/list beat where every shown name is spoken; per-beat logo-vs-spoken-name assert.
5. **Label overflow assert:** bar/chart inner text stays inside its bar; measure label width and fix font/position/bar; label bbox inside bar bbox (≥8px padding, incl. mid-grow) or fail.
6. **Original pacing restored (v9.9 — v9.8 readable-pacing merge cancelled):** the original pacing was right and is the standard again: beat average ~3s (benchmark 153 beats/448s), meaningful change/build every 2–3s inside build-not-cut scenes, median episode interval ≤3.5s, ≥13 episodes/min, ≥110 beats/8min, no static frame >5.0s; beat-density assert (max gap / episodes-per-min / median interval). **Never merge beats to lengthen scenes or demote beats to mini build-cards** unless the user explicitly asks (merging 153 beats into 73 scenes is the rejected v9.8 failure).
7. **Surgical-fix law (v9.9):** style ঠিক থাকলে শুধু নির্দিষ্ট সমস্যা surgical fix, style/pacing/layout বদলানো নিষেধ — when the user names specific problems, fix only those, smallest change, inside their own beat/scene; never change style/pacing/layout/scene structure/beat count/template choice unless the user explicitly asks; if a broader change seems necessary, ask first.

### 2. Persistent Top Chrome (Signature Continuity)
- **Top-Left:** Compact `#F4C430` gold pill tag + `54×54` pure-white squircle icon tile (`2.5px` gold border) + crisp chapter title (`top_ch*`).
- **Top-Right:** Sleek horizontal segmented golden dash progress tracker showing live chapter progression.

### 3. Pacing, Zero-Repeat Media & Voiceover Hygiene
- **Continuous Visual Rhythm (original pacing, restored v9.9):** beat average **~3s** (153 beats/448s benchmark), meaningful visual change **every 2–3s**, **no static frame >5.0s**, median episode interval **≤3.5s**, **≥13 change-episodes/min**, **≥110 visual beats per 8 minutes**, pre-render beat-density assert (max gap / episodes-per-min / median interval). Faster `1.5–4.5s` hooks & kinetic punches, rotating naturally across `broll_vid`, `gold_kinetic`, `broll_photo`, and `live_web`. **No beat merging / mini build-card demotion** unless the user asks (v9.8 readable-pacing merge cancelled). Sentence-length held screens banned in both styles.
- **100% Zero-Repeat Ledger Law (v9.8):** NEVER reuse ANY stock video, stock image, person photo, webpage capture, AI-made frame/screen, OR custom right-stage graphic/SVG composition from any previous video — and NEVER repeat any of them inside the same video! Every frame gets its own searched/downloaded or newly-made asset (same person = a different photo every time). Enforce via the persistent **asset ledger (name+hash+which video/beat)** and pre-render assert: no duplicate hash or name within this video or against all previous videos (plus the in-video `assert len(used) == len(set(used))` checks per asset type).
- **100% Untouched Raw Voice Fidelity (v9.2 Permanent Law):** NEVER apply `afftdn`, `highpass`/EQ, `acompressor`, `loudnorm`, or ANY filter to the user's raw voiceover (`Raw/*.wav`), and NEVER cut or edit any section of the user's audio unless explicitly instructed by the user! Map beats via `silencedetect` on the untouched raw audio (`-0.12s` pre-cut lead + `0.26–0.32s` snappy entrances) and preserve the exact original voice untouched at unity `0 dB`.

---

## Permanent Premium Bengali Font Pack (`Brand Kit/Fonts/`)
Visual specimen preview: [FONT_SPECIMEN_PREVIEW.png](file:///c:/Users/user/Desktop/videos/Brand%20Kit/Fonts/FONT_SPECIMEN_PREVIEW.png)
- **Primary Bengali Display & Body:** `Lipighor_AdorNoirritVR.woff2` (Li Ador Noirrit Variable, Lipighor)
- **Artistic Small Lead-In:** `CharuChandan-Regular.ttf` (fallback: `Lipighor_AlinurTumatul.woff2`)
- **Ultra-Heavy Thumbnail / Impact:** `Lipighor_AlinurSangbadpatra2.woff2`
- **English Tech / Brand Words:** `Poppins-Black.ttf` / `Poppins-ExtraBold.ttf` / `Poppins-Bold.ttf`
- **Technical Rule:** ALWAYS inline local fonts as **Base64 `data:` URIs** in Chromium sprite scripts and verify `document.fonts` load status (`loaded === total`) with `letter-spacing: 0 !important;` — NEVER rely on `file:///` in `about:blank`, and NEVER use retired `Hind Siliguri` or `Noto Sans Bengali`.

---

## Thumbnail Standard — Editorial Collage (v9.4, 2026-12-25)
- **Default thumbnail style** (user mandate, inspired by Turag Decodes @turagdecodes — never an exact/recognizable copy, always Labib's own branding): cream paper canvas `#F3EDE0` with subtle grain, thin top category line (`LABIB MAHMUD • AI • BANGLADESH`), huge 2-line black Bangla question headline (3–6 words, `Lipighor_AlinurSangbadpatra2`, one key phrase in signal red `#E8321E`, English words in Poppins-Black), rotated red tape sub-hook label, official brand logos in white rounded squares, one fresh topic photo inside a bold red circle on the right (~40%), small rotated Bangla tag badge, sepia city-street strip along the bottom.
- **NEVER use Labib's own photo/portrait in thumbnails** (no host cutout/circle; portrait is for in-video `host_intro`/`gold_outro` only). Old torn-paper portrait thumbnail is retired unless explicitly requested.
- Approved example: 2026-12-25 AI-future video Variant A (headline left, subject right), user-picked. Offer 2 variants when unsure.

---

## Style 2 — Editorial Decoded (summary; full spec in `Editorial_Decoded_Style/`)
- Paper-collage documentary grammar learned from Turag Decodes frame analysis (2026-12-25), never copied assets/frames: three canvases only (cream paper = evidence/math, deep green = main argument, near-black navy = quote/risk), one signal-red accent, huge black/red Bangla headlines, chapter pill top-left, one-line white subtitle bottom-center.
- **Build-not-cut pacing (original pacing, v9.9):** canvas scenes live 10–40s, elements accumulate/transform/shrink-to-corner/grey-out/strike-through, **with a meaningful change every 2–3s inside the canvas** (beat avg ~3s, no static frame >5.0s, ≥13 episodes/min, ≥110 beats/8min; no beat merging/mini build-card demotion unless the user asks — v9.8 readable-pacing merge cancelled); hard cuts rare (≤~1.5/min); transitions varied CapCut-style (wipe/slide-push/fade-dissolve/zoom/mask reveal + red-edge/halftone wipe/canvas pan), line wipes reveal the new frame, never same transition twice in a row. Reference grammar copied exactly (`References/TURAG_REFERENCE_LINKS.md`), assets fresh via the zero-repeat ledger.
- **Asset grammar (v9.6, measured):** hero object/card 12–37% frame area; stock moving/full-bleed or ≥35%W card (≥3 stock/photo treatments per chapter, ≥4 per 60s); photo source ≥1920px displayed ≥35%W; logos large (80–90px list, 150–270px wall) staggering 0.4–0.8s on spoken names; numbers 119–162px biggest text, headline ≈56–72px. Small assets/empty canvas banned.
- **Physical data-viz:** numbers get a body (waffle grid, money stack, dot wall, ghost-marker bar, pie draw) and count-ups land exactly on the spoken number; logos/cards/ticks land on their spoken names/clauses; every number carries a source/qualifier footnote.
- Ease-out motion, almost no overshoot (stamp slam excepted), slow push-in on every scene, slight card tilt + soft shadow, **no grain/noise textures (v9.6)**. Recipes: `Editorial_Decoded_Style/SHOT_BIBLE.md` (23 templates S01–S23, beat plan cites S-codes, no simplification) + `ANIMATION_COOKBOOK.md`.

---

---

## Style 3 — Live Motion Graphics over Scene Background (v10.0, 2027-01-01; summary — full spec in `Style3_Motion_Graphics/`)
- **Workflow first:** audio পেলে আগে সম্পূর্ণ script + timeline (কোন কথা কত সেকেন্ডে), তারপর beat plan ও ভিডিও।
- **Background law:** প্রতিটি frame-এর background-এ voice-এ বলা দৃশ্যেরই stock footage / stock image / **নিজে বানানো scene image (প্রাধান্য)**; খালি/plain/grid-only frame নিষেধ; stock কম ও শুধু license-safe হলে (copyright ঝুঁকি)। হালকা frosted veil-এর ওপর overlay, যাতে দৃশ্য ও text দুটোই পড়া যায়।
- **Overlay grammar (reference থেকে শেখা, asset fresh):** হালকা নীল (`#F1F5FB`) grid veil, glossy 3D বল/capsule accent, pill badge + STEP pill, ছোট ধূসর lead-in + বিশাল কালো/blue-gradient kinetic hero (word-by-word blur/slide reveal), glass UI card (timeline/chat/TTS/upload/progress), cursor click, typing, progress/% count-up, live waveform, chip stagger, checkmark pop, strikethrough, smooth zoom transition। 9:16 grammar 16:9-তে adapt: বাঁয়ে text column + ডানে card column default, hook/verdict-এ center layout।
- **Live animation law:** element সত্যিকারের কাজ করবে (type/bar ভরা/সংখ্যা ওঠা/cursor click-এ UI প্রতিক্রিয়া/waveform নড়া/playhead চলা); মূর্তি-স্থির element ও হালকা bobbing নিষেধ। Recipes: `Style3_Motion_Graphics/ANIMATION_COOKBOOK.md`।
- **Common laws:** voice-visual exact match, spoken-company-only logo, zero-repeat ledger (background সহ), geometry/label asserts, varied reveal transition, original pacing, untouched voice, ≥16 Mbps export, thumbnail standard — Style 1/2-এর মতোই বাধ্যতামূলক। Pre-render assert checklist: `Style3_Motion_Graphics/STYLE_GUIDE.md` §9।
- **3-style ritual:** নতুন audio-তে Style 1/2/3 তিনটিরই sample একই spoken beat-এ (pre-specify করলে skip); এক ভিডিওতে style মেশানো নিষেধ।

## Permanently Banned Patterns (Never Ship Again!)
- **NO** generic Tailwind/SaaS rounded dark cards (`border-radius: 16px`, thin colored top borders, `০১/০২/০৩` rounded number pills, rounded pill eyebrows, nested rounded dashboard boxes).
- **NO** fabricated HTML news/article mockup cards when a real live website/article can be captured via Chromium CDP.
- **NO** ugly skinny 3-column vertical portrait strips (`636×1080`) jammed together slicing subjects or colliding with pills.
- **NO** blurry, pixelated, upscaled, watermarked, or low-resolution stock videos/images.
- **NO** V8 cream `#F2EEE3` / dark-green `#0E4D3A` / lime `#C6F135` boxy slides or persistent bottom black subtitle bars (unless subtitles are explicitly requested).
- **NO** heavy black fake AI drop shadows or crude programmer-coded SVG people/vehicles/drones.
- **NO** audio filtering, denoising (`afftdn`), compression (`acompressor`), EQ, `loudnorm`, or unsolicited cuts on the user's raw voiceover (`Raw/*.wav`) — keep the user's voice 100% untouched unless the user explicitly requests a specific cut!
- **NO v9.8/v9.9 defects:** squashed/clipped round caps or off-path strokes (non-uniform scale; arc alignment); any repeated stock/photo/person image/AI-made screen within or across videos (ledger assert); a red/coloured line rising alone without wiping in the next frame, or the same transition twice in a row; logos of companies not spoken in that beat; bar/chart labels overflowing their bar; merging beats to lengthen scenes / demoting beats to mini build-cards under a "readable pacing" model (cancelled v9.8 §6); changing style/pacing/layout when the user only named specific problems (v9.9 surgical-fix law).

---

## Permanent Sound Effects (`sound effect\`) & Untouched-Voice Audio Mix (v9.2)
- **100% Untouched Raw Voice:** Keep the user's exact `Raw/*.wav` audio completely unmodified (ZERO `afftdn`, ZERO `highpass`/EQ, ZERO `acompressor`, ZERO `loudnorm` on voice, ZERO unsolicited cuts). Resample losslessly (`soxr`, 48 kHz stereo PCM, unity `0 dB`) only for mixing, and encode final audio at transparent **`AAC 320k`** so zero hissing ("শিস শিস") or quality loss ever occurs.
- **Real Studio WAV SFX Only (`c:\Users\user\Desktop\videos\sound effect\`):** Visual-sync strictly mapped per archetype (`01_whoosh_swipe/02_whoosh_fast.wav` on `gold_wipe`, `05_impact_hit/48_bass_hit.wav` on `gold_ring`, `04_text_title/37_text_pop.wav` on logo/spotlight reveals, `06_object_motion/64_paper_slide.wav` on `live_web`, `05_impact_hit/47_thud_soft.wav` on red-tape hits, `03_ui_click_pop/23_click_soft.wav` on gold kinetic hits, `11_story_outro/99_outro_chime.wav` + `A_friendly_social-me_#3-1794677049130.wav` on `host_intro`/`gold_outro`). ZERO random filler SFX!
- **Gentle Balance Below Voice:** Sidechain-duck ONLY the subtle dark-investigative underscore underneath the untouched voice (NEVER touch the voice channel), keep mix cleanly below clipping (`TP <= -1.0 dBTP`) by adjusting ONLY music/SFX levels.
- **Final Export Target (v9.6 Quality Law):** `1920×1080`, `30 fps`, `H.264 High@L4.0 (yuv420p tv-range, bt709)`, **measured video bitrate ≥16 Mbps** via ABR floor (`-b:v 20M -minrate 16M -maxrate 24M -bufsize 48M`, preset slow, `-g 60`; CRF-only banned — flat frames starve to <1 Mbps and break under Premiere/YouTube re-encode), native-1920 PNG frames, no grain textures, **`AAC 48 kHz Stereo (320k)`**, `+faststart`. Download versions ≥6–8 Mbps or labeled PREVIEW ONLY — DO NOT UPLOAD; upload master named `*_UPLOAD.mp4`.
