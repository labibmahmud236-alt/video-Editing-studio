# V9 Gold Kinetic — Approved Master Production Blueprint

This folder preserves the exact reusable engine scripts behind Labib Mahmud's **#1 User-Approved Master Video**:
- **Approved Benchmark Video:** [V9_APPROVED_MASTER_ai-claude-curzon-hall-gold-kinetic.mp4](file:///c:/Users/user/Desktop/videos/Approved%20Videos/V9_APPROVED_MASTER_ai-claude-curzon-hall-gold-kinetic.mp4) (`12m 32s`, `1920×1080`, `30 fps`, `-14.01 LUFS / -1.48 dBTP`)

## Included Reference Engine Files
1. **[v9_sprites.mjs](file:///c:/Users/user/Desktop/videos/Editing%20Style/V9_Gold_Kinetic_Blueprint/v9_sprites.mjs)** — Headless Chromium CDP transparent PNG sprite generator with:
   - Base64-embedded authentic Lipighor / Bangla Free Fonts (`Lipighor_AdorNoirritVR.woff2`, `CharuChandan-Regular.ttf`, `Poppins-Black.ttf`) + `document.fonts.ready` assertion.
   - `mixText()` automatic English `Poppins-Black` wrapping inside Bengali headlines.
   - Top-left chapter badge chrome (`#F4C430` pill + `54×54` white-squircle icon with `2.5px` gold rim + crisp title).
   - Free-floating left-stage **Small-Over-Huge** kinetic typography (`CharuChandan` `44px` `#D8D4CC` lead-in over `Lipighor_AdorNoirritVR` `800` Bold white + `#F4C430` Gold OR `-2.6°` tilted `#DC2626` crimson tape).
   - Minimalist bespoke right-stage SVG/HTML visual metaphors (ZERO bloated Tailwind/SaaS dark cards).
   - `gold_ring` chapter reveals, `gold_logos` white-squircle logo grids, `gold_spotlight` 3-podium reveals, `host_intro`, and `gold_outro`.
2. **[v9_render.py](file:///c:/Users/user/Desktop/videos/Editing%20Style/V9_Gold_Kinetic_Blueprint/v9_render.py)** — Multiprocess 30fps `1920×1080` OpenCV + FFmpeg compositor (`CRF 16`, `yuv420p`, `bt709`) with:
   - Deep Matte Obsidian (`#0D0E11`) canvas + warm golden radial ambient glow + 36 drifting warm micro-dust particles.
   - Top-right segmented golden dash progress tracker.
   - Sub-pixel floating-point `smooth_cover()` Ken Burns (`cv2.warpAffine`, zero jitter) and `smooth_web_scroll()` live webpage scroller.
   - Signature fast Diagonal Solid Gold (`#F4C430`) Parallelogram Whip-Wipe (`gold_wipe`) between chapters.
   - Sleek bottom dark scrim + free-floating kinetic typography over full-bleed 1080p stock videos (`broll_vid`) and real photos (`broll_photo`).
3. **[capture_live_webs_v2.mjs](file:///c:/Users/user/Desktop/videos/Editing%20Style/V9_Gold_Kinetic_Blueprint/capture_live_webs_v2.mjs)** — Real live webpage capture engine via headless Chromium CDP (cookie/ad removal + clean `1440×2000` tall PNGs for silky 30fps scrolling — NEVER fake HTML news cards).
4. **[v9_audio.py](file:///c:/Users/user/Desktop/videos/Editing%20Style/V9_Gold_Kinetic_Blueprint/v9_audio.py)** — Audio mixing & broadcast mastering pipeline:
   - Subtle dark-investigative felt/cello underscore (`-11 dB` + `2.4 kHz -4 dB` vocal pocket EQ + sidechain ducking + `0.65s` earned silence dips before every `gold_wipe`).
   - Exact visual-synced studio WAV SFX mapping exclusively from `c:\Users\user\Desktop\videos\sound effect\`.
   - Two-pass linear `loudnorm` targeting **`-14.0 LUFS / -1.5 dBTP`**.

## How to Use for Every New Video
- Copy and adapt these scripts into the new project's scratch build directory for each new voiceover/topic.
- **Keep the exact visual grammar, palette, fonts, pacing mix (`~36% gold_kinetic / ~34% broll_vid / ~13% broll_photo / ~8% live_web / ~9% chapter rings, intro, logo/spotlight, outro`), transitions, and audio mix.**
- **Replace 100% of the media, live website captures, logos, and right-stage micro-visuals with fresh, topic-specific, 100% zero-repeat Full-HD assets** — NEVER recycle clips or photos from previous videos!
