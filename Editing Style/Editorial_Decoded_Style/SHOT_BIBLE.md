# Style 2 — Editorial Decoded SHOT BIBLE (v9.9, 2026-12-27 — v9.7 templates + v9.8 correctness/ledger/transition/logo/label laws + v9.9 surgical-fix law & original pacing restored; v9.8 readable-pacing merge cancelled)

**এটাই Style 2-এর আইন।** User-এর নির্দেশ (2026-12-25): Style 2 select করলে হুবহু reference
ভিডিওগুলোর মতো বানাতে হবে — stock footage/image, company icon/logo, real-time animation,
object সব মনোমুগ্ধকরভাবে, বড় আকারে, voice-এর সঙ্গে মিলিয়ে। **নিজের মতো সরলীকরণ নিষেধ।**
সীমা একটাই: reference-এর footage/frame/asset/text copy নয় — grammar/layout/typography/
motion হুবহু মেপে recipe, প্রতিটি asset fresh free source থেকে।

**v9.9 আইন (2026-12-27, user-এর সংশোধন থেকে — দুই style-এই প্রযোজ্য, বিস্তারিত SKILL.md v9.9 §1–§7):**
1. **Geometry assert:** arc/rainbow/line/path-এর stroke সবসময় path-এর ওপরেই; round cap চাপা/squashed হবে না — অসম scale (`scaleX != scaleY`, `preserveAspectRatio="none"`) নিষেধ, cap-এর জায়গা (≥ stroke-width/2+2px padding) clip নয়; render-এর আগে start/mid/end frame audit-এ geometry যাচাই, fail = render নয়।
2. **Zero-repeat ledger:** এক ভিডিওর ভেতরে ও ভিডিওর পর ভিডিও stock footage/image, ব্যক্তির ছবি, AI-বানানো frame/screen কোনোটাই দুইবার নয়; প্রতিটি frame-এর জন্য আলাদা asset খুঁজে download / নতুন করে বানানো, একই ব্যক্তি হলে প্রতিবার আলাদা ছবি; asset ledger-এ নাম+hash+কোন ভিডিওতে ব্যবহৃত লিখে pre-render assert — duplicate hash/নাম থাকলে fail।
3. **Transition grammar:** লাল দাগ/রেখা একা উঠে শেষ হবে না — রেখা wipe-এর ধার: দাগ যত এগোবে পেছনে নতুন frame reveal, পুরনো মুছবে; সব জায়গায় একই transition নয়, CapCut-ধাঁচের varied transition (wipe, slide/push, fade/dissolve, zoom, mask reveal) যেখানে যেটা মানায়, পরপর একই transition নয়।
4. **Spoken-company-only logo:** শুধু যেই কোম্পানি/বিষয়ের কথা বলা হচ্ছে তারই logo/ছবি; অন্য কোম্পানির logo কখনো নয়; ব্যতিক্রম শুধু তুলনা/তালিকা beat যেখানে সব নামই voice-এ বলা হচ্ছে; pre-render assert: beat-এর logo তালিকা spoken নামের সাথে হুবহু মিলবে।
5. **Label overflow assert:** bar/chart-এর ভেতরের লেখা bar-এর ভেতরেই থাকবে; label width মেপে font/position/bar ঠিক করা, label bbox bar bbox-এর ভেতরে (≥8px padding, mid-grow অবস্থাসহ) না থাকলে fail।
6. **Original pacing বহাল (v9.9 — v9.8 readable-pacing merge বাতিল):** original ভিডিওর pacing-ই standard — beat গড় ~3s (153 beat/448s), build-not-cut scene-এর ভেতরে build/change প্রতি 2–3s, median episode interval ≤3.5s, ≥13 episode/min, ≥110 beat/8min, static frame >5.0s নিষেধ (end card ব্যতিক্রম); assert: `max_gap_between_visual_changes <= 5.0s`, `episodes_per_min >= 13`, `median_episode_interval <= 3.5s`। **Beat merge করে scene লম্বা করা বা beat-কে mini build-card-এ নামিয়ে আনা নিষেধ**, user স্পষ্ট করে না বললে (153 beat merge করে 73 scene করা v9.8 version user বাতিল করেছে)।
7. **Surgical-fix আইন (v9.9):** style ঠিক থাকলে শুধু নির্দিষ্ট সমস্যা surgical fix, style/pacing/layout বদলানো নিষেধ — user যেই সমস্যাগুলো বলবে শুধু সেগুলোই সবচেয়ে ছোট বদলে ঠিক করো, নিজের beat/scene-এর ভেতরেই; style/pacing/layout/scene structure/beat সংখ্যা/template বদল user না বললে নিষেধ; বড় বদল লাগবে মনে হলে আগে user-কে জিজ্ঞেস করো।

**ভিত্তি:** দুটি user-সরবরাহকৃত reference ভিডিওর shot-by-shot measured analysis
(Video 1: 509s, 52 template-segment, 14 template; Video 2: 577s, 63 scene, 23 template)।
দুটো মিলিয়ে এই Bible-এ **23টি template (S01–S23)**। সব মাপ 1920×1080 stage-এ
(720p মাপ ×1.5); layout coordinate %-এও দেওয়া।

**দুই ভিডিওর পার্থক্য ও default সিদ্ধান্ত:**
| বিষয় | Video 1 | Video 2 | **Default (এই Bible)** |
|---|---|---|---|
| Headline font | English grotesque sans 700–800 | Serif display (Playfair-ধরনের) 96–165px, italic accent | **Serif display** — দ্বিতীয় ভিডিওতে headline-এর প্রধান ধাঁচ, বেশি scene-এ (document/chart/quote সবখানে), editorial পরিচয়ের মূল; sans variant = বিকল্প (S12/S19-এর word-list, chart label, logo wordmark-এ sans-ই থাকে) |
| Chapter pill | নেই (statement-title বিকল্প) | top-left, ~90% scene-এ | **Chapter pill ON** — দর্শককে অধ্যায় চেনায়, দ্বিতীয় ভিডিওর প্রধান ধাঁচ; hook/sting/credits-এ বন্ধ |
| Mono kicker | শুধু code-এ | eyebrow/masthead/axis-এ সর্বত্র | **Mono kicker ON** (evidence voice) |
| Accent red | `#FA3E1A` | `#F05030`–`#F85A35` | `#F05030` (badge/stamp গাঢ় `#C01020`) |
| Canvas ভাগ | graphic ~62% / stock ~24% / photo ~14% | graphic 53.6% / stock plate 33.4% / photo 13% | graphic 54–62% / stock plate 24–33% / photo ~13% |

---

## 1. Canvas System (তিন canvas + stock plate; চতুর্থ রঙ আবিষ্কার নিষেধ)

| Canvas | Spec (1080p) | অর্থ |
|---|---|---|
| **Cream paper** | radial-gradient(120% 90% at 50% 42%, `#F6F2EA` 0%, `#EDE7DA` 55%, `#D5CFC0` 100%); কোণে ~15% গাঢ় vignette | প্রমাণ, নথি, হিসাব, checklist, data-viz |
| **Deep green** | radial-gradient(90% 80% at 50% 45%, `#104A3F` 0%, `#0A342D` 55%, `#082624` 100%) + blueprint grid 60px cell, `rgba(255,255,255,.04)` 1px | মূল যুক্তি, explainer, chapter title, object stage |
| **Navy ink** | radial-gradient(90% 80% at 50% 45%, `#171D29` 0%, `#0D121B` 55%, `#070A0F` 100%) | উদ্ধৃতি, ঝুঁকি, রাতের stock, verdict, end card |
| **Charcoal (isometric)** | `#1A1D22`–`#272A2F` + object-এর নিচে soft coloured floor glow | শুধু S13 isometric metaphor |
| **Stock plate** | full-bleed চলমান footage/photo + veil (নিচে) | hook, জায়গা/প্রতিষ্ঠান, আবেগ |

- **Paper grain নিষেধ (v9.6):** repeating-gradient/noise texture full-frame-এ banned
  (ঝিরঝিরে + encoder bit নষ্ট)। Paper feel = রঙ + vignette + card shadow।
- Canvas বদল = অর্থ বদল। Cream↔navy alternation-ই প্রধান rhythm; green সংরক্ষিত
  (এক অধ্যায় + accent)। Cream ~34%, navy ~38%, stock-dark ~20%, green ~4% (Video 2 মাপ)।
- Safe area: content x 6–94%, y 8–86%; **নিচের 12% subtitle-এর জন্য ফাঁকা** সব template-এ।
  Margin ~5–6%W। Hero object/card frame area-র 12–37%; element group 3–8টি (সাধারণত ~5);
  empty area 35–55% — কিন্তু খালি canvas-এ একটা ছোট card বসানো banned (v9.6)।

## 2. Color Semantic Law (রঙ = অর্থ, কখনো সাজসজ্জা নয়)

| Token | Hex | অর্থ — শুধু এই কাজে |
|---|---|---|
| Signal red-orange | `#F05030` (range `#F05030`–`#F85A35`) | verdict, বিপদ, open/challenger, count, strike, stamp, একটিমাত্র keyword/সংখ্যা |
| Deep red | `#C01020` | badge, blocked state, country tag |
| Royal/electric blue | `#262FC8`–`#2A36FE` | **শুধু** closed/incumbent, AI/agent node, frontier — লালের বিপরীত জোড়া হিসেবে |
| Check green | `#1F9C68` (dot `#45D389`) | permitted/on/verified ✓ — ক্ষুদ্র মাত্রায় |
| Cream text | `#F3EFE4`–`#F5F0E0` | dark/green canvas-এ লেখা (খাঁটি সাদা নয়) |
| Ink text | `#101318`–`#14161A` | cream canvas-এ লেখা; greyed row `#A4A59F` |
| Muted label | canvas অনুযায়ী 55–65% opacity / mono grey `#8A8F98` (dark), `#6B6B66` (cream) | source/date/kicker |
| Card cream | `#EFE9D8`–`#FAF6ED` | document/exhibit card (canvas-এর চেয়ে এক ধাপ হালকা) |

নিয়ম: **প্রতি scene-এ লাল একবারই** (এক keyword/সংখ্যা/stamp) — pixel-এর <2% কিন্তু
~70% scene-এ উপস্থিত; লাল = যতিচিহ্ন, রং নয়। Blue আর red একসঙ্গে এলে অর্থ সবসময়
closed বনাম open/danger। Green কখনো headline রঙ নয়।

## 3. Typography System

| ভূমিকা | Font (free) | মাপ @1080p | নিয়ম |
|---|---|---|---|
| **Serif display headline** | Playfair Display 600/700 (+italic) | 96–165px, line-height 1.02–1.1, letter-spacing −1% | sentence case; emotional/accent শব্দ italic, প্রায়ই লাল; verdict এক-শব্দ ~190–260px |
| Sans bold (বিকল্প headline + label) | Inter 700/800 | headline 54–114px; chart/list label 30–60px; leaderboard number ~60px | Video 1 variant; logo wordmark, তারিখ, physical number-এও |
| **Mono kicker** | IBM Plex Mono 500/600, UPPERCASE, letter-spacing .18em | 20–24px | eyebrow, masthead (source · date), axis label, caption — "documentary evidence" কণ্ঠ |
| Bangla display | Lipighor_AdorNoirritVR / AlinurSangbadpatra2 (Base64) | chapter প্রশ্ন cap-height 165–195px; headline 56–96px | cream on green/navy, কখনো red on cream; centred, baseline ~55%H |
| Serif quote/document | Playfair/Lora 400–600 | quote 45–60px lh 1.28–1.35; document title 33–45px; body 22–28px | serif = উদ্ধৃতি/নথি; key phrase লাল serif |
| Stamp/badge | Inter 800 UPPERCASE | 21–30px, 2–3px border, −2°…−4° rotate | লাল; badge pill `#C01020` সাদা লেখা |
| English tech word | Poppins-Black (studio) / Inter 800 | context অনুযায়ী | Bangla লাইনের ভিতরে Latin শব্দ auto-switch |

Font-ই তথ্যের ধরন বলে: **serif = উদ্ধৃতি/নথি/দাবি, sans = সংখ্যা/তালিকা/logo,
mono = প্রমাণ-লেবেল, Bangla display = অধ্যায়ের প্রশ্ন।** Hind Siliguri/Noto Sans
Bengali banned (studio law)। সব font Base64 embed, `document.fonts.ready` assert।

### Subtitle spec (সব template-এ হুবহু এক)
- এক লাইন, centred, **bar/box কখনো নয়**; baseline zone y 91–95%H (bottom ≈34–45px)।
- Font Lipighor bold **45–48px @1080p**, প্রস্থ ≤72% frame; cream canvas-এ ink,
  dark/stock-এ cream + `text-shadow:0 2px 12px rgba(0,0,0,.55)` (শুধু stock-এ)।
- Latin শব্দ Latin font-এ একই মাপে। বদলায় ঠিক spoken phrase boundary-তে (hard swap,
  fade নয়), প্রতি ~3–5s। Credits/hook-sting-এ subtitle নেই।

### Chapter pill spec
- Top-left: x 5.7% (≈110px), y 9.9% (≈107px)। Cream chip ~51×30px radius 3–4px,
  ভিতরে অধ্যায় নম্বর ink bold ~20px; 14px পরে Bangla অধ্যায়-নাম ~25px cream
  (cream canvas-এ pill কালো, নাম ink — invert)।
- Intro-র পর ~90% scene-এ থাকে; hook (প্রথম ~40s), logo sting, credits-এ নেই।
  এটাই একমাত্র persistent HUD।

## 4. Motion Grammar (সব template-এর সাধারণ আইন)

- **Build, don't cut:** এক canvas scene 6–26s (গড় 9–10s) বাঁচে; element একে একে
  spoken beat অনুযায়ী যোগ হয়, আগেরটা থাকে / dim (40–60%) হয় / ছোট হয়ে কোণে সরে
  (0.6–1.0s morph) / grey হয়ে যায় / strike হয়। Hard cut বিরল (reference-এ
  scene>0.3 cut মাত্র 15–17টি পুরো ভিডিওতে) — canvas রঙ বদলালেই।
- **Original pacing (v9.9 — v9.8 readable-pacing merge বাতিল):** original
  pacing-ই standard: beat গড় ~3s (153 beat/448s), scene-এর ভেতরে
  **build/change প্রতি 2–3s**, median episode interval ≤3.5s, ≥13 episode/min,
  ≥110 beat/8min, **static frame 5.0s-এর বেশি নয়** (end card ব্যতিক্রম)।
  Assert: `max_gap_between_visual_changes <= 5.0s`, `episodes_per_min >= 13`,
  `median_episode_interval <= 3.5s`। **Beat merge করে scene লম্বা করা বা
  beat-কে mini build-card-এ নামানো নিষেধ** (user না বললে)। Slow push-in একা
  change নয়; hold-still-ও নয় — লম্বা বাক্য clause-level build-এ ভাঙো।
- **Entrance:** fade + rise 12–24px, **0.35–0.6s** ease-out `cubic-bezier(.22,.61,.36,1)`;
  card-এ সঙ্গে rotate −2°→0° + scale .96→1 ("paper placed on a desk")। Bounce/overshoot/
  elastic কখনো নয়।
- **Stagger voice-locked, fixed নয়:** logo row নাম বলার সঙ্গে ~1.0–1.3s ব্যবধানে;
  list row 1.5–3s; এক group-এর ভিতরে (bar/icon) 0.08–0.15s; checklist 0.3–0.6s।
  দুটি unrelated element একই 0.3s window-তে ঢুকবে না।
- **Count-up:** 0→target **1.2–1.6s** easeOutCubic (বড় সংখ্যায় সর্বোচ্চ 2.5s), spoken
  number শেষ হওয়ার মুহূর্তে land করে, তারপর ≥2s hold; unit/source line পরে fade-in।
- **Strikethrough:** লাল রেখা বাঁ→ডান ~0.4s/row, উপর→নিচ; row text একই সঙ্গে grey/red
  desaturate; শেষ strike-এর ~0.8s পরে badge stamp।
- **Highlight/outline:** marker wash বাঁ→ডান ~0.5s; hand-drawn লাল rounded-rect outline
  SVG path draw ~0.8s (সামান্য wobble, CSS border নয়)।
- **Line/curve draw:** stroke-dashoffset 0.8–1.5s (map arc 2–3s, line chart ~6s)।
  **Geometry assert (v9.8):** stroke সবসময় path-এর ওপরে, round cap চাপা নয় —
  অসম scale/`preserveAspectRatio="none"` নিষেধ, cap padding ≥ stroke-width/2+2px
  (clip নয়); start/mid/end audit frame-এ যাচাই।
- **Camera:** stock plate slow push-in 103–106% scene জুড়ে (6–15s) বা ধীর pan;
  graphic canvas locked; isometric-এ stage অনুযায়ী dolly/zoom reframe 0.8s ease;
  parallax ≤6px। Zoom transition শুধু v9.8 varied-transition grammar অনুযায়ী পরিমিতভাবে (পরপর একই transition নয়); whip/spin/glitch নেই।
- **Transition (v9.8 grammar):** লাল দাগ/রেখা একা উঠে শেষ হবে না — রেখা wipe-এর
  চলমান ধার: দাগ যত এগোবে পেছনে নতুন frame reveal হবে, পুরনো মুছবে। Varied
  CapCut-ধাঁচের transition যেখানে যেটা মানায়: (a) line/edge wipe (2–3px লাল edge
  line-সহ ~0.4–0.6s, reveal-সহ), (b) slide/push (পুরনো card সরে, নতুন ঢোকে),
  (c) fade/dissolve (stock plate-এর মধ্যে 0.5–1s), (d) zoom (in/out through),
  (e) mask reveal (shape/text/object mask), (f) halftone dot wipe / canvas pan /
  canvas বদলে hard cut। **পরপর একই transition নয়**, একটাই transition পুরো
  ভিডিও জুড়ে নয়; beat plan-এ প্রতি cut-এর transition type লেখা ও assert।
- **Hold discipline (original pacing, v9.9):** শেষ build step-এর পর পূর্ণ
  composition 2–5s hold ("read the evidence" pause) — কিন্তু সেই hold-এর
  ভিতরেও subtitle বদল + push-in/build চলবে; static gap 5.0s ছাড়াবে না।
  Scene কখনো motion-এর মাঝখানে শেষ নয়। Beat merge করে hold লম্বা করা নিষেধ।
- **Voice-sync:** element আসে ঠিক যে শব্দে তার কথা বলা হয় সেই মুহূর্তে (−0.12s pre-cut
  studio law); নাম বলা = logo আসা, সংখ্যা বলা = count-up land, প্রশ্ন বলা = "?" / outline।

## 5. Asset Sourcing Pipeline (fresh, free, বড় — ছোট/ঝাপসা banned)

| Asset | Source | Spec |
|---|---|---|
| **চলমান stock clip** | Pexels/Pixabay/Mixkit (free license) | ≥1080p source assert, watermark-free; full-bleed 100% বা 50/50 split বা ≥35%W card; veil 55–70% black-navy + desaturate teal/navy দিকে + vignette; **কখনো খালি B-roll নয়** — সবসময় label/headline/build overlay; প্রতি chapter ≥3 moving-stock/large-photo, প্রতি 60s ≥4 stock/photo asset |
| **Photo** | Wikimedia Commons / Pexels | source ≥1920px wide assert; displayed ≥35%W (portrait card ~35%W×71%H, landscape ≥45%W) বা full-bleed; polaroid: cream border ~15px পাশ/উপর, 51px নিচে mono caption, rotate −1.5°…+1.5°, shadow `0 27px 60px rgba(0,0,0,.45)`; B/W বা muted, `grayscale(.2–1) contrast(1.05)` |
| **Logo/icon** | Simple Icons / official SVG (brand press kit) | **বড়:** list icon 45–90px, wall wordmark 150–270px wide, hero mark ≥130px; monochrome cream (dark canvas) / ink (cream canvas), নিজস্ব রঙও চলবে wall-এ; tile/box নয় (শুধু ছোট লাল country badge ~51×33px); নাম বলার মুহূর্তে একে একে land; logo on-screen runtime-এর ~55–60% |
| **Document card** | নিজে বানানো masthead style-এ (S09 recipe) অথবা real capture ≥1440px wide | cream `#EFE9D8`, mono masthead (source · date), serif headline, 3–6 grey text-bar, 1 লাল highlight; fake screenshot সাজানো নয় — exhibit হিসেবে পড়তে হবে; real article থাকলে real capture বড় card-এ (≥45%W) slow pan/scroll |
| **Isometric metaphor** | নিজে আঁকা SVG/CSS 3D / pre-rendered sprite | low-poly object, soft shadow, floor glow; অংশ spoken order-এ আসে; label sans 26px + 30px logo পাশে; programmer-drawn মানুষ/গাড়ি নয় — বস্তু/ভবন/যন্ত্র |
| **Map** | নিজে আঁকা dotted SVG world/country | দেশ fill blue/red semantic; arc draw |

Zero-repeat ledger law (v9.8, কঠোরতর): একই stock footage/image, ব্যক্তির ছবি,
AI-বানানো frame/screen/graphic একই ভিডিওতে বা আগের কোনো ভিডিও থেকে repeat নয় —
প্রতিটি frame-এর জন্য আলাদা asset খুঁজে download / নতুন করে বানানো; একই ব্যক্তি
আবার এলে প্রতিবার আলাদা ছবি। Callback (S16/S21) মানেও fresh asset দিয়ে আগের
প্রমাণ আবার বলা, একই card/photo/screen ফিরিয়ে আনা নয়। **Asset ledger**-এ প্রতি
asset-এর নাম+hash+কোন ভিডিও/beat-এ ব্যবহৃত লিখে রাখো; pre-render assert-এ
duplicate hash/নাম (এই ভিডিও + সব আগের ভিডিও) থাকলে fail। Logo শুধু spoken
কোম্পানির (তুলনা/তালিকা beat-এ সব নাম spoken হলেই ব্যতিক্রম) — beat-এর logo
তালিকা spoken নামের সাথে মেলানোর assert বাধ্যতামূলক। প্রতিটি asset চোখে audit
(blurry/watermark/off-topic reject)। License/credit work folder-এ লিখে রাখো;
reference asset কখনো নয়।

## 6. Decision Table — Spoken Beat → Template

| Spoken beat ধরন | Template | নোট |
|---|---|---|
| Hook / rhetorical প্রশ্ন / জায়গা পরিচিতি | **S01** (stock+serif) → S12 | প্রথম 5s-এই বড় visual; chapter pill নেই |
| তিন ঘটনার তালিকা / roster | **S02** বা S11 | নাম = logo land, voice-stagger |
| কোম্পানির নামের তালিকা / সবাই একসঙ্গে / কে ভিতরে কে বাইরে | **S11** (wall/island/rows), S02 | excluded logo লাল glow-তে বাইরে |
| সংখ্যা / শতাংশ / টাকার অঙ্ক (shock) | **S14** count-up, S08 chart | সংখ্যা physical body পাবে; count-up spoken number-এ land |
| খবর / প্রমাণ / নথি / ঘোষণা / মামলা | **S09** document exhibit | সবচেয়ে বেশি ব্যবহৃত (15.9%); masthead+highlight |
| উদ্ধৃতি / কে বলেছে | **S10** polaroid quote | attribution আগে, argument পরে |
| তুলনা / দুই পক্ষ / ভালো-খারাপ | **S18** split, S04 spectrum, S03 redacted bars | blue=closed, red=open/danger |
| সতর্কতা / caveat / যা করা যাবে না | S19 strikethrough, S20 checklist, S12 verdict word | লাল strike + badge |
| Chapter শুরু / অধ্যায়ের প্রশ্ন | **S07** Bangla chapter title | red-edge wipe দিয়ে ঢোকে, pill চালু হয় |
| বিমূর্ত ধারণা / mechanism ব্যাখ্যা | **S13** isometric, S15 diagram | "মনে করুন…" beat; অংশ spoken order-এ build |
| তারিখ / deadline এগিয়ে আসা / আগে-এখন | **S21** timeline/big-date | পুরনো বছর grey strike, নতুন লাল |
| ভৌগোলিক বিস্তার / নিষেধাজ্ঞা | **S22** map arc | arc draw, ✕ badge, রঙ বদল |
| মাঝপথ সারাংশ-প্রশ্ন / দর্শক-প্রশ্ন | **S16** constellation | আগের card ছোট হয়ে ফিরে আসে (callback) |
| করণীয় / prescription list | **S20** numbered list | লাল mono numeral, voice-stagger ~2.5s |
| Verdict / মূল কথা এক লাইনে | **S12** big word, S07 verdict form | এক শব্দ/লাইন, রঙ swap-ই animation |
| CTA / follow / comment | **S23** terminal/CTA | UI হিসেবে visualise; তারপর credits |
| Credits/end | **S23** end card | subtitle/pill নেই, static hold |
| আইন আছে কিন্তু দরজা বন্ধ / প্রবেশ নিষেধ | S17 polaroid trio + door | |
| কোম্পানি কী নিয়ন্ত্রণ করে (itemised) | S06 photo+ledger | value mutate in place |
| Logo sting / channel পরিচিতি | S05 (2s) | Labib branding, reference sting copy নয় |

Beat plan-এ প্রতিটি beat-এর পাশে **template code (S01–S23) লেখা বাধ্যতামূলক**;
একই template পরপর দুই scene-এ নয় (callback S16/S21 পরে ফিরতে পারে, কিন্তু asset সবসময় fresh — v9.8 ledger)।

---
## 7. Template Catalog (S01–S23)

প্রতিটি recipe: কখন / layout (% + @1080p) / typography / asset / entrance+stagger /
camera / hold / exit / voice-sync। সাধারণ motion §4, রঙ §2, type §3 থেকে আসে —
নিচে শুধু template-নির্দিষ্ট মান।

### S01 — Full-bleed stock plate + serif headline (hook)
- **কখন:** hook, chapter reset, rhetorical প্রশ্ন, জায়গা/প্রতিষ্ঠান পরিচিতি, "বাস্তব জগতে মানে"।
  Reference: Video2 A (4×, গড় 5.8s) + Video1 T1 (12×, 23.7% — সবচেয়ে বড় পরিবার)।
- **Layout:** stock 100% frame; text block বাঁয়ে x 7%, mono kicker y ~40%, serif headline
  135–165px তার নিচে (bbox ~47%W×25%H), italic serif দ্বিতীয় লাইন 60–72px, 2px লাল rule
  ~450px, নিচে mono credit। Variant: headline ডান-নিচে; বড় বছর 165px sans 800 cream
  (লাল বছর = নতুন/ঝুঁকিপূর্ণ); checklist pill বাঁ-মাঝে x 6–55%, pill h ~51px gap 18px।
- **Asset:** চলমান stock ≥1080p (শহর/aerial/lab/server/phone/ভিড়), veil gradient
  `rgba(6,12,18,.72)→.25` লেখার দিক থেকে + নিচে গাঢ়, desaturate navy/teal।
- **Motion:** plate fade-in 0.8s push-in চলমান অবস্থায় (scale 1→1.05 scene জুড়ে);
  kicker→headline→italic→rule stagger 0.25s; লাল phrase spoken word-এ colourise;
  checklist item voice অনুযায়ী 0.5–1.5s ব্যবধানে।
- **Hold/exit:** 5–10s; cross-dissolve বা red-edge wipe। **Voice-sync:** প্রশ্ন/জায়গার নামে headline।

### S02 — Split stock + logo roster + stat/quote card (signature roster)
- **কখন:** কোম্পানির নাম বলা → পরিমাণ → বিচার, এক scene-এ। Video2 B (2×, গড় 16s)।
- **Layout:** dark stock plate full frame; list column ~38%W, row pitch 96–114px, icon
  45–90px + Inter 800 নাম 45–57px + ঐচ্ছিক লাল badge; প্রতি row-র নিচে hairline
  (column-এর ~55%W, 1px, 25% white)। বিপরীত পাশে cream card 42%×39% (x ~52–94%,
  y 17–55%), radius 20px, rotate −1°, mono masthead, giant serif count ~165px লাল +
  2-line sans label; পরে card content swap হয়ে short serif quote।
- **Motion:** row voice-stagger ~1.2s (নাম বলা = row আসা); card slide/rotate-in 0.5s,
  count-up 1.5s; শেষে strikethrough sweep + badge অথবা quote swap।
- **Hold:** 12–19s build, শেষ composition ≥2s। Mirror variant (list ডানে) দ্বিতীয় ব্যবহারে।

### S03 — Cream redacted-bars argument
- **কখন:** "কে বলে X বনাম তারা কী বিক্রি করে" contrast; নাম গোপন রেখে আকার দিয়ে যুক্তি। Video2 C।
- **Layout:** cream; italic serif keyword top-centre ~126px (bar build হলে ছোট হয়ে উপরে সরে);
  4টি horizontal ink bar h ~51px, width 55/45/52/40%W, x-start 17%, নিচের দুটি greyed;
  mono column label উপরে/নিচে; লাল hand-outline উপরের দুটি bar ঘিরে + ডানে mono tag;
  লাল italic serif conclusion ডান-নিচে ~54px + mono footnote।
- **Motion:** bar একে একে beat অনুযায়ী (0.5s rise), outline draw 0.8s, conclusion শেষে।
- **Hold:** ~12s।

### S04 — Spectrum / axis diagram
- **কখন:** trade-off framing, gap মাপা, দুই মেরু। Video2 D (3×) + Video1 T10 curve।
- **Layout:** navy/green; 1.5px axis ~55% frame (horizontal বা vertical); italic serif pole
  label 48–72px দুই প্রান্তে (cream বনাম লাল); dot marker 16–24px (blue=closed উপরে,
  red=open নিচে, glow shadow); bracket/brace gap দেখায়; mono micro-label।
- **Motion:** axis draw 0.8s, pole fade, bracket gap বলার সঙ্গে extend। **Hold:** 5–11s।

### S05 — Logo sting
- **কখন:** intro-র পরে channel পরিচিতি, end-card callback। Video2 E (2s)।
- **Layout:** dark textured canvas; লাল rounded-square app-icon ~96px (radius 22%) +
  Inter 800 wordmark বাঁ-কেন্দ্রে। **Labib-এর নিজের branding** — reference sting copy নয়।
- **Motion:** icon+wordmark fade-rise 0.4s, keyhole/wipe reveal পরের scene-এ। Hold 2s।

### S06 — Cream split: photo card + ledger rows
- **কখন:** "কোম্পানি কী নিয়ন্ত্রণ করে" itemised, তারপর owned alternative। Video2 F (2×, 11s)
  + Video1 T6 photo-card।
- **Layout:** বাঁয়ে dark photo card 43%×73% (x 4–47%, y 9–82%), radius 9–18px, ভিতরে
  নিচে logo + mono caption, chapter number ভিতরে top-left; ডানে mono section header +
  hairline, 3–4 ledger row (mono label বাঁয়ে 22px, serif value 66–81px, row pitch ~150px,
  hairline মাঝে)। Dark variant: polaroid portrait x 14–36% + headline ডানে 81px দুই লাইন।
- **Motion:** value mutate in place spoken beat-এ (দাম বাড়ে, version বাড়ে, on→off রঙ
  green→red flip); শেষে লাল hand-outline পুরো ledger ঘিরে + লাল mono footnote।
- **Asset:** still photo ≥1920px, slow zoom প্রায় বোঝা যায় না। **Hold:** 8–14s।

### S07 — Bangla chapter title / verdict
- **কখন:** অধ্যায়ের প্রশ্ন হুবহু বলা, verdict form। Video2 G (4×, গড় 5s) + Video1 T13।
- **Layout:** green grid বা navy glow full canvas; Bangla display প্রশ্ন centred y 38–52%
  (cap-height 165–195px), নিচে mono English gloss 23px letterspacing .3em; verdict form-এ
  নিচে ছোট sans list শব্দে শব্দে আসে। Question-pill variant: 5টি outline pill ছড়ানো
  অবস্থানে, প্রতিটি প্রশ্ন voice-এ এলে fade-in।
- **Motion:** red-edge wipe দিয়ে ঢোকে, title fade-rise 0.5s, gloss 0.3s পরে; hold 2.5–9s।
  এই scene থেকেই chapter pill চালু।

### S08 — Charts (line / leaderboard / price / stacked share)
- **কখন:** evidence number, তুলনা, share বদল। Video2 H (4×, 8.7%, গড় 12.5s) + Video1 T8।
- **Sub-variant:** (a) **Line chart** green canvas: দুই curve draw বাঁ→ডান ~6s (blue উপরে,
  red নিচে, area glow 12% opacity), Bangla annotation + bracket time-gap, end label।
  (b) **Leaderboard bars** navy: 4 row, logo বাঁয়ে icon 66px, Inter নাম 33px, rounded bar
  h ~45px radius 999 (blue ×3, red ×1, gradient+glow), bold number ডানে ~60px; bar grow
  0.9s stagger 0.15s; mono source header pill-এর নিচে। (c) **Price bars** cream: serif
  দাম বাঁয়ে ~81px (ink বনাম red), thick bar h ~24px proportional, % tag পরে।
  (d) **Stacked share** cream: দুই thick bar h ~39px, লাল segment ink bar-এর ভিতরে grow
  (width % transition 1s), giant লাল serif % ডানে ~96px count/flip বছর/source বদলালে,
  tick + mono axis label, italic serif প্রশ্ন top-left দেরিতে।
- **Motion/voice-sync:** প্রতিটি mutation = একটি spoken number; bar/segment ঠিক সেই
  সংখ্যা বলার সময় বদলায়। **Hold:** 6–26s build।
- **Label overflow assert (v9.8):** bar-এর ভেতরের লেখা bar-এর ভেতরেই থাকবে —
  label width মেপে font/position/bar ঠিক করো; label bbox bar bbox-এর ভেতরে
  (≥8px padding, bar বাড়ার মাঝের অবস্থাসহ) না থাকলে render নয়।

### S09 — Document / news exhibit card (সবচেয়ে বেশি ব্যবহৃত)
- **কখন:** source cite করা — "এই যে নথি"। Video2 I (10×, 15.9%, গড় 9.2s) + Video1 T2/T3।
- **Layout variant:** card over stock plate + বড় logo বিপরীতে; card বাঁয়ে + serif
  statement ডানে navy-তে; tall memo page centre-right cream-এ (~26%×78%) redacted line +
  লাল badge, headline শব্দ একে একে লাল highlight; policy card centre (~52%×46%) যার body
  বদলে এক giant serif শব্দ; checklist card green tick-সহ; dossier page (card x 7–95%,
  y 4–89%, eyebrow→headline 69px→serif quote→source→hairline→redacted bar+stamp, ডান-উপরে
  বড় লাল "?" ~225px)।
- **Card anatomy:** cream `#EFE9D8`–`#FAF6ED`, radius 10–20px, shadow `0 45px 90px
  rgba(0,0,0,.45)`, rotate −1°…+1°, padding ~54px; mono masthead 19–20px grey
  (source · date · tag), serif headline 33–45px, 3–6 grey text-bar (h 10px, `#C9C2AE`,
  radius 5px, width 92/85/70%), **1টি লাল highlight** (marker wash/underline), ঐচ্ছিক লাল
  stamp badge bottom-right। Floating variant: card x 41–89%, y 27–58% dark stock-এর উপর।
- **Motion:** rise+rotate settle 0.5–0.6s; highlight sweep spoken key phrase-এ ~0.5s;
  দ্বিতীয় exhibit এলে card ছোট হয়ে পাশে সরে। **Hold:** 4–14s।
- **Asset নিয়ম:** নিজে বানানো masthead exhibit অথবা real capture বড় আকারে — ছোট fake
  screenshot নয়।

### S10 — Polaroid quote / portrait quote
- **কখন:** নামকরা ব্যক্তি বলেছেন — attribution আগে, argument পরে। Video2 J (4×, 5.7%)
  + Video1 T9 (5×, 11.4%)।
- **Layout:** navy/cream; polaroid বাঁয়ে ~31%×62% (cream frame, B/W portrait, mono
  name/role caption নিচের strip-এ, rotate −1.5°); ডানে oversized quote mark ~81px serif
  (blue/red), serif quote 45–60px lh 1.28–1.35 (2–3 লাইন), key phrase লাল serif, mono
  date নিচে; পরে mono footnote "but also…" line। Dual variant: দুই portrait দুই পাশে,
  মাঝে ফাঁকা, নাম+quote প্রতিটির নিচে 30–36px (মতভেদ তুলনা)। Mirror variant দ্বিতীয়
  ব্যক্তিতে। Argument variant-এ quote সরে pill list আসে, arrow draw হয়।
- **Asset:** press/stage portrait still ≥1920px, zoom প্রায় নেই, প্রতিষ্ঠানের wordmark
  portrait-এর নিচে-বাঁয়ে overlay 30px। **Motion:** polaroid drop/rotate-in, quote লাইন
  ধরে fade stagger 0.2s voice-এর উদ্ধৃতি পড়ার সঙ্গে। **Hold:** 6–17s।

### S11 — Logo wall / island / rows
- **কখন:** কে sign করেছে / কে ভিতরে কে বাইরে — consensus ও isolation। Video2 K (3×, 5.4%)
  + Video1 T4।
- **Layout:** (a) **Island:** navy, বড় dark ellipse ~46%×44%, 6–7 cream logo orbit
  অবস্থানে; একটি logo বাইরে ডানে লাল glow (`drop-shadow(0 0 36px rgba(240,80,48,.8))`)
  + italic caption নিচে। (b) **Wall:** cream, 8 logo 2 row × 4 (icon+wordmark ~180px wide
  প্রতিটি, optical size মিলিয়ে, tile নয়), লাল "+N more"; পরে পুরো wall ছোট হয়ে উপরের
  তৃতীয়াংশে, মাঝে লাল Bangla প্রশ্ন। (c) **Rows:** navy, দুই labelled row ছোট logo
  (then বনাম now), দ্বিতীয় row-তে লাল underline/dim। Island-কেন্দ্রে seal ~135px variant-ও আছে।
- **Motion:** logo pop/fade-rise stagger 0.1–0.3s (wall) বা voice-paced 0.3–0.5s
  (নাম বলা = logo আসা); শেষে wall pan/shrink পরের beat-এ। **Hold:** 3.5–15s।

### S12 — Big logo / big word statement
- **কখন:** verdict বাক্য, অধ্যায়-মোড়, যৌথ ঘোষণা। Video2 L (3×) + Video1 T13।
- **Layout:** minimal canvas, একটাই ধারণা: mono kicker + giant serif word 190–260px
  (লাল→blue swap) + serif sub-line 44–66px; অথবা cream-এ giant wordmark বাঁয়ে ~96px +
  দুটি ছোট proof line coloured marker-সহ; অথবা লাল serif caps word + arrow + logo/$ glyph;
  dashed box variant (w ~58%, h ~42%, wordmark 81px + caption, নিচে লাল note)।
- **Motion:** colour swap-ই animation (transition 0.6s), spoken verdict word-এ বদলায়।
  **Hold:** 3–9s।

### S13 — Isometric metaphor build (explained core)
- **কখন:** বিমূর্ত business/technical mechanism physical model বানিয়ে বোঝানো। Video2 M
  (5×, 13%, গড় 15s) + Video1 T10।
- **Layout:** charcoal/cream stage; low-poly isometric object (city/cloud block, chip,
  twin tower, castle-moat, keyring, lock, lattice) frame-এর 40–70%; soft shadow + floor
  glow blob প্রতিটি object-এর নিচে; label Inter 600 26px + 30px logo object-এর পাশে
  (leader line ছাড়া)।
- **Motion:** অংশ spoken order-এ আসে (building→annex→server row→road dot→label);
  competitor dot orbit, zoom, flag, তিন variant পাশাপাশি, water drain, dot invade —
  sub-grammar scene অনুযায়ী; camera reframe stage-এর মাঝে 0.8s ease, cut নয়; line/curve
  draw-on 0.8–1.5s, dot ঢেউয়ে। Agent-loop variant: কেন্দ্রে blue বৃত্ত d ~225px
  (`#2A36FE`), ring + 3 cream pill label।
- **Asset:** নিজে আঁকা SVG/CSS-3D sprite; spring/bounce নয়, ease-out cubic। **Hold:** 7–34s
  (সবচেয়ে লম্বা scene এখানেই, কিন্তু ভেতরে build/change প্রতি 2–3s — original pacing, v9.9)।

### S14 — Physical count-up / radial number / dot-field
- **কখন:** scale shock number, শতাংশের শারীরিক রূপ। Video2 N (3×, 4.5%) + Video1 T8।
- **Layout variant:** (a) **Radial:** navy, dotted ellipse ring + spoke, কেন্দ্রে glowing
  লাল icon, giant serif number top-left ~96–150px + mono caption, logo pill ডানে stack।
  (b) **Code-wall/stock-এর উপর number** + chat-bubble card। (c) **Progress count:** server
  stock-এর উপর ধাপে ধাপে count (64→278→469→500) + লাল progress rule। (d) **Dot-field:**
  বর্গ dot-grid ~38%W×76%H হাজার হাজার dot, পাশে সংখ্যা 90–108px, তুলনায় লাল ছোট সংখ্যা,
  grid রঙ black→grey "কম" বোঝাতে, একটিমাত্র লাল dot highlight, নিচে dashed pill-এ caveat;
  zoom-in দিয়ে শুরু, pull-back। (e) **Code card + number:** কালো code card x 6–34%,
  mono 18–20px, traffic-light dot, পাশে বড় সংখ্যা 81–96px count-up, ✓/✗ status line।
- **Motion:** count-up 1.2–1.6s easeOutCubic, spoken number-এ land, hold ≥2s, তারপর
  supporting element। সংখ্যাই frame-এর সবচেয়ে বড় জিনিস।

### S15 — Diagram (flow / network / code panel / explainer)
- **কখন:** mechanism/process ব্যাখ্যা। Video2 O (3×) + Video1 T8 explainer/T10।
- **Layout:** icon→block→icon flow; দুই-column mono code panel + লাল "refused" stamp;
  node-network graph (লাল line, labelled node, dotted ellipse boundary) + পাশে stat card;
  explainer: title উপরে কেন্দ্রে 54px, বাঁয়ে icon+label pill (blue accent), device icon row,
  message pill, ডানে বড় cream বৃত্ত d ~285px প্রাপক। পাতলা 1.5–3px line `#3A4356`,
  mono label 18–21px।
- **Motion:** element voice অনুযায়ী একে একে, line draw 0.4–0.8s করে, message pill morph
  হয়ে সরে। **Hold:** 2–10s।

### S16 — Evidence constellation / verdict node
- **কখন:** মাঝপথ সারাংশ-প্রশ্ন, শেষের দর্শক-প্রশ্ন/verdict। Video1 T7 (3×)।
- **Layout:** dark canvas; কেন্দ্রে cream বৃত্ত d ~180px, ভিতরে লাল "?" ~96px; চারপাশে
  ছোট card (w 270–390px, h 135–210px, radius 15px, ±2° rotate) — photo/document/date/
  redacted card; কেন্দ্র থেকে পাতলা লাল রেখা 2px প্রতিটি card-এ। Verdict variant: কেন্দ্রে
  দুটি pill (cream filled বনাম outline), মাঝে লাল "?" বৃত্ত d ~66px, subscribe pill এখানেই।
- **Motion:** card একে একে fade-rise (আগের প্রমাণ মনে করানোর সঙ্গে), রেখা draw 0.4s করে,
  শেষে option pill। **Visual callback মানেও fresh asset** (v9.8 ledger): আগের প্রমাণের বিষয় ফিরে আসে নতুন ছবি/card/screen দিয়ে — একই asset দ্বিতীয়বার নয়।
  **Hold:** 3.5–11s।

### S17 — Polaroid trio + door
- **কখন:** আইন আছে কিন্তু দরজা বন্ধ। Video2 P।
- **Layout:** cream; তিন tilted polaroid photo centre stagger-in (legal imagery, প্রতিটি
  ~24%W), তারপর ছোট হয়ে বাঁয়ে; ডানে tall dark double-door graphic ~24%×62% build হয়ে
  বন্ধ হয়; নিচে mono caption।
- **Motion:** polaroid stagger 0.3s, shrink 0.8s, door panel scaleX close 0.8s। **Hold:** ~11s।

### S18 — Split-screen comparison
- **কখন:** একই নিয়ম, ভিন্ন পরিণতি; দুই পক্ষের যোগাযোগ; ভালো/খারাপ ব্যবহার। Video2 Q
  (4×, 6.8%) + Video1 T11।
- **Layout:** দুই stock half, মাঝে 1.5–3px cream divider, mono pole label (blue `#7C8CFF`
  বনাম red `#FF8A70`), serif outcome line ~108px green/red dot-সহ, top-centre italic
  verdict line দেরিতে, নিচে progress rule (full বনাম empty); navy/cream half variant;
  দুই rounded photo card ~27%×34% mono caption-সহ, বাঁয়েরটা grey-out + লাল stamp;
  তিন column variant (stock triptych বা dome plate-এর উপর blue/red/blue edge line,
  মাঝে stat card, doc card দেরিতে উপরে drop)।
- **Motion:** ডান পাশ সাধারণত দ্বিতীয়ে build হয় ("কিন্তু অন্য পাশে…"); দ্বিতীয় panel
  slide-in-এ প্রথমটা সংকুচিত (flex-grow transition 0.8s)। **Hold:** 3–15s।

### S19 — Word-list strikethrough / toggle / ceiling
- **কখন:** capability list-এ এক exclusion, সতর্কতা, "আগে ছিল X এখন Y"। Video2 R + Video1 T8।
- **Layout:** dark plate-এর উপর mono header + logo; serif word row ~60px শব্দে শব্দে আসে,
  শেষ শব্দ লাল, তারপর লাল strikethrough draw + mono footnote। Cream variant: কেন্দ্রে একটাই
  UI বস্তু — toggle switch ~225×165px OFF লালে; দুটি box (কালো filled ~450px বনাম dashed
  outline) তুলনা; বড় শব্দজোড়া পুরনো grey+লাল strike, নতুন লাল 108px; উপরে ছোট প্রশ্ন-line
  24px, নিচে source 18px। Probabilistic dots variant: dashed রেখা, লাল/নীল dot ছড়ায়,
  একটা রেখা পার হয়।
- **Motion:** strike scaleX 0→1 0.4–0.6s, replacement শব্দ লালে fade/slide-in সঙ্গে সঙ্গে;
  toggle knob slide। **Hold:** 4–17s।

### S20 — Numbered list / checklist card (prescription)
- **কখন:** করণীয়, নিয়ম, checklist verdict। Video2 S + Video1 T8 checklist।
- **Layout:** cream; mono header top-left-of-centre; 4 row — লাল mono numeral 24px, serif
  item ~39px, লাল mono sub-tag, hairline; composition বাঁ-কেন্দ্রে 45%W, ডানে উদার খালি
  cream। Checklist-card variant: cream card x 14–72%, y 28–58%, eyebrow + দুটি ✓ line
  36–42px bold (✓ বৃত্ত 30px `#1F9C68`), ডানে লাল stamp, source line নিচে।
- **Motion:** row voice-stagger ~2.5s (prescription) / 0.3–0.6s (checklist)। **Hold:** 2–14s।

### S21 — Timeline then/now + big-date browser pill
- **কখন:** deadline এগিয়ে আসা, আগে-এখন তুলনা। Video2 T + Video1 T5/T8 timeline।
- **Layout:** (a) **Then/now:** dusk skyline plate, logo top-centre; বাঁয়ে বছর serif
  ~96px blue + italic quote, divider, ডানে বছর লাল + sans gloss; দ্বিতীয় column "আজ"
  beat-এ build। (b) **Big-date:** green canvas, ডান-কেন্দ্র column x 42–72%: browser
  address pill (w ~645px, h ~66px, cream, radius 999, lock icon + domain + লাল
  strikethrough cert label), নিচে ছোট label 21px, তারিখ ~114px sans 800 cream; দ্বিতীয়
  তারিখ পাশে — পুরনো বছর grey strikethrough + নতুন বছর লাল একই baseline। একই template
  পরে callback হিসেবে পুনর্ব্যবহার। (c) **Timeline chart:** title 42px, অনুভূমিক অক্ষ
  x 12–94%, বছর tick 20px, লাল pill marker, পেছনে dashed পুরনো marker, বাঁকা লাল arrow
  পুরনো→নতুন draw 0.8s, নিচে caption 20px।
- **Motion:** pill slide-in, তারিখ count/fade, strikethrough draw 0.5s + লাল বছর pop
  scale .96→1। **Hold:** 8–15s। (Callback-এ ফিরলেও asset fresh — v9.8 ledger।)

### S22 — World map arc
- **কখন:** ভৌগোলিক বিস্তার, নিষেধাজ্ঞা/অনুমতির timeline। Video2 U + Video1 T12 (19s)।
- **Layout:** navy dotted world map ~86%W full-frame-প্রায়; দেশ fill গাঢ় blue-grey
  `#141C2C`–`#252E41`, একটি দেশ blue highlight, গন্তব্যে লাল dot; উপরে-বাঁয়ে কালো pill-এ
  wordmark+ব্যাখ্যা 21px; নিচে-বাঁয়ে তারিখ pill (cream ও লাল), পরে সবুজ pill; ছোট cream
  pill label bottom-centre variant।
- **Motion:** arc draw 2–3s, মাঝপথে লাল ✕ বৃত্ত pop (~54px), arc রঙ বদলে সবুজ হয়ে আবার
  draw; camera ধীর zoom-out। **Hold:** 5–19s।

### S23 — Terminal/CTA + credits end card
- **কখন:** closing instruction + CTA, তারপর credits। Video2 V/W + Video1 T14।
- **Layout:** (a) **CTA:** laptop plate ফিরে আসে; বাঁয়ে dark terminal card `#0B0F16`
  radius 21px mono 24px typed line; cream comment-box card + লাল subscribe pill
  bottom-left/centre build-in। (b) **Credits:** flat `#070A0F`; বাঁয়ে x ~6% column —
  লাল icon tile ~168–180px radius 22%, Inter 800 wordmark ~60px / Bangla channel নাম
  ~54px bold, নিচে source/footage credit 17–22px muted line-height 1.55, max-width ~52%,
  ~6 line। বাকি frame ফাঁকা।
- **Motion:** terminal type-on, comment/subscribe build; credits fade-in, static hold,
  subtitle/pill নেই। **Hold:** CTA ~8s, credits 5–6s।

---

## 8. HTML Template Files (`templates/`)

Reusable starting point (নিজের লেখা code, placeholder asset/text, 1920×1080,
Base64 font embed-এর comment-সহ):
- `templates/s01-stock-serif-headline.html` — S01 full-bleed stock + serif headline + subtitle + chapter pill
- `templates/s09-document-exhibit-card.html` — S09 document exhibit card over stock
- `templates/s02-s11-logo-roster-wall.html` — S02 roster + S11 logo wall stagger
- `templates/s14-cream-countup-polaroid.html` — S14 cream count-up/chart + S10 polaroid quote

Template ব্যবহার মানেই recipe শেষ নয়: প্রতিটি ভিডিওতে asset/headline/metaphor fresh,
timing voice cue অনুযায়ী বসাতে হবে, element মাপ এই Bible-এর নিচে নামানো যাবে না।

## 9. Pre-Render Assert Checklist (Style 2, fail = render নয়)

1. Beat plan-এ প্রতিটি beat-এ template code (S01–S23); একই template পরপর নয়।
2. Original pacing (v9.9, v9.8 readable-pacing merge বাতিল): beat গড় ~3s (153 beat/448s), build/change প্রতি 2–3s, median episode interval ≤3.5s, ≥13 episode/min, ≥110 beat/8min, max static gap ≤5.0s; beat merge/mini build-card demotion নেই।
2a. Surgical-fix scope (v9.9): শুধু user-এর বলা নির্দিষ্ট সমস্যা ঠিক হয়েছে — style/pacing/layout/scene structure/beat সংখ্যা বদলায়নি (user না বললে)।
2b. Geometry: প্রতি arc/line/path-এর start/mid/end audit frame-এ stroke path-এর ওপরে, round cap চাপা/clipped নয়, অসম scale নেই।
2c. Zero-repeat ledger: duplicate hash/নাম নেই (এই ভিডিও + সব আগের ভিডিও); প্রতি frame-এ আলাদা asset, একই ব্যক্তির আলাদা ছবি; ledger-এ নাম+hash+ভিডিও লেখা।
2d. Transition: লাল রেখা wipe হিসেবে নতুন frame reveal করে; varied type, পরপর একই নয়।
2e. Logo: beat-এর logo তালিকা = spoken নাম (তুলনা/তালিকা ব্যতিক্রমে সব নাম spoken)।
2f. Label overflow: প্রতি bar/chart label-এর bbox bar-এর ভেতরে (≥8px padding, mid-grow-সহ)।
3. Canvas ভাগ: graphic 54–62% / stock plate 24–33% / photo ~13%; cream↔navy alternation।
4. Logo on-screen ~55–60% runtime; প্রতি named company logo বড় আকারে (§5 মাপ)।
5. Stock চলমান ≥1080p, photo ≥1920px source ও ≥35%W display; veil/treatment §5 অনুযায়ী।
6. Subtitle এক লাইন bar-হীন §3 spec; chapter pill §3 spec (hook/sting/credits ছাড়া)।
7. লাল প্রতি scene-এ একবার; blue শুধু closed/AI; green শুধু permitted/✓।
8. Count-up/strike/outline/logo-land voice cue-তে; entrance 0.35–0.6s ease-out, bounce নয়।
9. Export v9.6 quality law: ≥16 Mbps measured, native 1920 PNG frame, no grain texture।
