# Style 3 — Live Motion Graphics over Scene Background (v10.0, 2027-01-01)

> তৃতীয় house style। Style 1 (V9 Gold Kinetic) ও Style 2 (Editorial Decoded)-এর পাশাপাশি, কোনোটাকে replace করে না। User প্রতি ভিডিওতে style বেছে নেয় (3-style selection ritual, SKILL.md)।
> Grammar শেখা হয়েছে user-এর দেওয়া একটি 9:16 reference ভিডিও (~104s, 540×960, 30fps, "How to create Motion Graphics with AI") frame-by-frame analysis করে। **Reference-এর footage, frame, asset, text, logo-arrangement কখনো copy করা যাবে না, repo-তেও রাখা যাবে না** — শুধু grammar/motion ভাষা, সব asset fresh।

---

## 0. Style 3-এর মূল সংজ্ঞা (এক বাক্যে)

**প্রতিটি frame-এর background-এ voice-এ বলা দৃশ্যেরই ছবি/ফুটেজ (নিজে বানানো scene image প্রধান), আর তার ওপরে reference-ধাঁচের live motion-graphics element (kinetic text, glass UI card, cursor, typing, progress, waveform, chip, icon) — যেগুলো সত্যিকারের কাজ করে, মূর্তির মতো স্থির থাকে না।**

Style 1/2 থেকে পার্থক্য: Style 1 = obsidian/gold canvas + hybrid archetype; Style 2 = paper-collage canvas + build-not-cut; **Style 3 = scene background সবসময় (100% coverage) + glossy light motion-graphics overlay layer**। এক ভিডিওতে তিন style মেশানো যাবে না; common laws (untouched voice, word-timed sync, zero-repeat ledger, spoken-logo, geometry/label asserts, pacing, export ≥16 Mbps, thumbnail standard) তিন style-এই বাধ্যতামূলক।

---

## 1. বাধ্যতামূলক workflow — আগে script + timeline, তারপর ভিডিও (user rule 1)

Audio/script পেলে Style 3-তে render-এর আগে এই ক্রম বাধ্যতামূলক, কোনো ধাপ skip নয়:

1. **সম্পূর্ণ script বের করা:** user script দিলে সেটাই exact; শুধু audio দিলে transcription (Bengali exactness-এর জন্য whisper large-v3-turbo / user script preferred; word timing-এর জন্য faster-whisper base `bn`, `word_timestamps=True`)।
2. **Timeline তৈরি:** কোন কথা কত সেকেন্ডে — word/segment-level start–end সহ (`silencedetect` ~45s chunk + word timestamps, SKILL.md v9.3 procedure)। প্রতিটি beat-এর: start/end, spoken words, background scene বর্ণনা, overlay element, transition।
3. **Beat plan:** §7 decision table দিয়ে প্রতি beat-এ element বাছাই; background asset source (generated/stock) ও ledger entry পরিকল্পনায় লেখা।
4. তারপরই asset তৈরি/সংগ্রহ → sample/audit frame → §9 assert checklist → render।

Timeline ছাড়া "আন্দাজে" beat বসানো নিষেধ — voice-visual exact match timeline থেকেই প্রমাণিত হবে।

---

## 2. BACKGROUND LAW — প্রতিটি frame-এ দৃশ্য (user rule 2, সবচেয়ে কঠোর)

- **100% background coverage:** প্রতিটি frame-এর background-এ থাকবে **stock footage / stock image / নিজে বানানো (AI/generated) scene image** — voice-এ সেই মুহূর্তে যে দৃশ্যের কথা বলা হচ্ছে, ঠিক সেই দৃশ্য। **খালি/plain/শুধু-রঙের frame সম্পূর্ণ নিষেধ** (reference-এর হালকা grid canvas একা background হিসেবে চলবে না — grid/glossy বল হলো overlay/decoration layer, background নয়)।
- **প্রাধান্য নিজে বানানো scene image-এর:** copyright ঝুঁকি এড়াতে stock কম ব্যবহার হবে। Default = প্রতি beat-এর জন্য fresh generated/authored scene image (বিষয় অনুযায়ী: জায়গা, বস্তু, মানুষের কাজ, যন্ত্র, শহর, প্রকৃতি — যা voice বলছে)। Generated scene-এ কোনো real কোম্পানির logo/text বানানো যাবে না (logo শুধু spoken কোম্পানির, official asset হিসেবে overlay-তে)।
- **Stock শুধু license-safe হলে:** watermark-free, license যাচাই করা, ≥1080p/≥1920px wide, এক clip ≤6.5s (Rights Manager সুরক্ষা, SKILL.md v8.1), subtle grade + 1.04× flow। License অনিশ্চিত হলে stock নয় — generated scene বানাও।
- **Background treatment:** scene যেন পড়া যায় আবার overlay text-ও পড়া যায় — হালকা frosted/soft-light veil বা gradient scrim (reference-এর light aesthetic ধরে: সাদা/হালকা নীল veil ~35–55%, প্রয়োজনে শুধু text-এর পেছনে soft blur panel), vignette হালকা। Background-কে এত অন্ধকার/ঝাপসা করা যাবে না যে দৃশ্য চেনা যায় না; আবার এত raw-ও নয় যে text হারিয়ে যায়।
- **Background motion:** stock হলে নিজের motion; still scene image হলে ধীর Ken Burns / parallax push (1.00→1.06, ease-in-out) — কিন্তু এটা overlay-র live animation-এর বিকল্প নয় (§5)। Background বদল voice-এর দৃশ্য বদলের সঙ্গে sync (pre-cut −0.12s)।
- **Zero-repeat:** background scene/stock/image প্রতি beat-এ আলাদা, আগের ভিডিওরটাও নয় — asset ledger + hash assert (§9)। একই দৃশ্য আবার এলে নতুন angle/composition-এ fresh scene।

---

## 3. Reference grammar — যা analysis-এ মাপা/দেখা গেছে (fresh asset দিয়ে পুনর্নির্মাণ)

Reference (9:16, 104.4s, 30fps) থেকে শেখা grammar; সংখ্যাগুলো 540×960 থেকে 1920×1080-তে scale করা (§6):

### 3.1 Canvas / রঙ (overlay layer-এর palette)
- ভিত্তি রঙ মাপা: হালকা নীল-সাদা `#F1F5FB` / `#F0F4FA` / `#EFF3F9`, সাদা `#FFFFFF` card। সূক্ষ্ম grid (হালকা নীল line, বড় cell) + নরম radial glow।
- **Glossy 3D বল/shape:** হালকা নীল gradient sphere (highlight ওপরে-বাঁয়ে, soft shadow), frame-এর কোণা/নিচে cluster, আকারে ছোট-বড় মিশ্র; সঙ্গে ছোট হলুদ বল, লাল/নীল/সবুজ capsule-আকৃতির accent shape কিনারায় আংশিক কাটা (bleed-off)। এগুলো decoration — Style 3-তে background scene-এর ওপরে হালকা opacity-তে, দৃশ্য ঢেকে নয়।
- Accent রঙ: primary blue gradient (হালকা আকাশি → গাঢ় নীল, headline-এর key word + button + STEP pill), কালো `#111`-ধাঁচের headline word, ধূসর ছোট line, orange/red (IMPORTANT/FINAL STEP pill, warning), সবুজ (success/checkmark/Following), হলুদ (ছোট accent)। এক beat-এ **একটাই** accent রঙ hero; বাকি neutral।
- Semantic রঙ: নীল = প্রধান/AI/তথ্য, orange-red = সতর্কতা/গুরুত্বপূর্ণ, সবুজ = সফল/সম্পন্ন, ধূসর+লাল দাগ = বাতিল/ভুল (strikethrough)।

### 3.2 Typography — kinetic, small-over-huge
- ওপরে ছোট pill badge (সাদা glass pill, ছোট icon + category text), তার নিচে প্রয়োজনে **STEP pill** (নীল gradient, সাদা bold, যেমন STEP 01) বা orange IMPORTANT/FINAL STEP pill।
- **ছোট ধূসর lead-in line** (regular weight) + **বিশাল bold শব্দ/বাক্যাংশ** — এক অংশ কালো, key অংশ blue gradient (বা accent রঙ)। এক beat-এ hero text 1–3 শব্দের punch; পুরো বাক্য headline নয়।
- Word-by-word reveal: শব্দ blur→sharp + slide-up + fade, voice-এর শব্দের সঙ্গে একে একে (§5 cookbook)।
- Bangla-তে একই কাঠামো: ছোট line CharuChandan/হালকা, hero Lipighor AdorNoirrit 800; English/সংখ্যা Poppins-Black/ExtraBold (`mixText()`), Base64 embed + `document.fonts.ready` assert, `letter-spacing: 0`। Hind Siliguri/Noto Sans Bengali নিষেধ।

### 3.3 Glass UI card (কাজের প্রমাণ দেখানোর যন্ত্র)
- সাদা/হালকা glass card: বড় radius (~24–32px @1080p), 1px হালকা border, নরম বড় shadow, ভেতরে আসল UI-এর মতো গঠন — header row (ছোট logo/title + status), body, footer button।
- দেখা card ধরন: video-editor **timeline** (রঙিন track bar, playhead চলমান, timecode), **chat/prompt card** (typing হচ্ছে, send button), **script/file card** (file নাম + skeleton line), **TTS card** (voice chip সারি, Generate button, waveform), **upload/attachment card** (file chip grid), **progress/generating card** (% ring + bar ভরছে, Download button), **phone mockup** (ফলাফল দেখানো)।
- Card শুধু ছবি নয় — ভেতরের জিনিস **কাজ করে**: playhead এগোয়, text type হয়, chip select হয়, bar ভরে, % ওঠে, button-এ cursor click পড়ে (§5)।

### 3.4 Element ভাষা
- **Cursor:** আসল OS-ধাঁচের arrow cursor পথ ধরে এসে target-এ click (press scale + ripple), তারপর UI-তে প্রতিক্রিয়া (select/highlight/নতুন card)।
- **Typing animation:** prompt/chat-এ অক্ষর ধরে type, blinking caret, "+ Typing" status chip।
- **Progress / count-up:** bar/ring ভরা + % সংখ্যা ওঠা একসঙ্গে, শেষে checkmark pop।
- **Live waveform:** voice beat-এ নীল bar waveform নড়ে (কথার amplitude-এর মতো), dotted tail।
- **Chip stagger:** ছোট pill chip (topic/feature/file) একে একে pop/slide হয়ে সাজে, voice-এর নাম ধরে।
- **Checkmark / cross pop:** সবুজ tick বা লাল × scale-pop, verdict মুহূর্তে।
- **Icon hero:** বড় glossy icon tile (play button, warning triangle, download arrow, app icon) কেন্দ্রে, নরম glow/shadow।
- **Strikethrough:** ভুল/পুরনো কথায় লাল দাগ টানা (draw-on)।
- **Smooth zoom transition:** scene বদলে zoom-in/out + blur দিয়ে গলে যাওয়া; hard cut প্রায় নেই — element morph/slide হয়ে পরের beat-এ যায়।

### 3.5 ছন্দ
- Reference-এ scene-cut প্রায় ধরা পড়ে না (smooth transition-ই নিয়ম); beat ছোট (কয়েক সেকেন্ড), প্রতি beat-এ একটাই নতুন তথ্য/কাজ। Style 3-তে studio pacing-ই বাধ্যতামূলক: beat avg ~3s, change/build প্রতি 2–3s, static >5s নিষেধ, ≥110 beat/8min (v9.9 §6)।

---

## 4. রঙ ও type spec (16:9, 1920×1080)

| Token | মান | ব্যবহার |
|---|---|---|
| Canvas veil | `#F1F5FB` @ 35–55% over scene | background-এর ওপর হালকা স্তর |
| Card glass | `rgba(255,255,255,0.88)` + blur | UI card, pill badge |
| Ink | `#101318` | hero কালো শব্দ |
| Muted | `#5B6472` | ছোট lead-in line |
| Primary blue gradient | `#6FB7FF → #1D6FF2` (135°) | key word, STEP pill, button, waveform |
| Warning orange-red | `#FF7A1A → #F43F2E` | IMPORTANT pill, warning, strikethrough `#E53935` |
| Success green | `#22C55E` | checkmark, 100%, Following |
| Accent yellow | `#FFC93C` | ছোট বল/chip accent (কম) |
| Shadow | `0 24px 60px rgba(20,50,110,0.18)` | card/icon নরম ছায়া |

- Hero text: 84–120px @1080p (1–2 শব্দ হলে বড়), lead-in 36–44px, pill 26–30px bold, card ভেতরের text 28–36px, button 30–34px। সংখ্যা/% hero হলে 110–150px।
- এক frame-এ element group 3–6টি; hero (text বা card) frame-এর 12–37% area; চারপাশে breathing room — background দৃশ্য দেখা যেতেই হবে।

---

## 5. LIVE ANIMATION LAW (user rule 4)

- প্রতিটি element **সত্যিকারের কাজ করবে**: type হবে, bar ভরবে, সংখ্যা উঠবে, cursor click করবে, waveform নড়বে, playhead চলবে, chip select হবে, checkmark আঁকা হবে। Recipe ও timing: `ANIMATION_COOKBOOK.md`।
- **নিষেধ:** মূর্তির মতো স্থির element বসিয়ে রাখা; হালকা ওপরে-নিচে **bobbing/floating loop** দিয়ে "animation" চালানো; শুধু fade-in হয়ে থেমে যাওয়া; background Ken Burns-কেই একমাত্র motion ধরা।
- প্রতিটি beat-এ অন্তত **একটি কাজের animation** voice-এর শব্দে শুরু হয়ে voice-এর মধ্যেই শেষ/পরিণতি দেখাবে (click→প্রতিক্রিয়া, typing→সম্পূর্ণ লাইন, 0%→লক্ষ্য %)।
- Motion মসৃণ ও উদ্দেশ্যমূলক: ease-out প্রধান, ছোট overshoot শুধু pop-এ; ঝাঁকুনি/spin/glitch নিষেধ।

---

## 6. 9:16 → 16:9 landscape adaptation (channel 16:9)

Reference portrait; channel landscape। Grammar একই, layout বদলাবে:

- **Background scene** full-bleed 1920×1080 (generated scene landscape-এই বানাতে হবে; portrait asset crop করে নয়)।
- **দুই-স্তম্ভ layout default:** বাঁয়ে kinetic text block (pill → lead-in → hero), ডানে glass card/icon hero (frame-এর ~38–46% width)। Voice অনুযায়ী উল্টোও হতে পারে; পরপর দুই beat-এ একই layout নয়।
- **Center layout** শুধু hook/verdict/step-title beat-এ: মাঝখানে hero text, নিচে ছোট card/chip সারি।
- Pill badge ওপরে-বাঁয়ে (chapter/step), top-right-এ হালকা progress dash রাখা যায়; bottom ~10% subtitle-safe (subtitle দিলে এক লাইন, bar ছাড়া)।
- Glossy বল/capsule decoration কোণায় bleed-off, background-এর মূল বিষয় ঢাকবে না; প্রতি beat-এ decoration-এর অবস্থান/আকার বদলাবে (একই সাজ repeat নয়)।
- Card landscape-এ চওড়া হবে (timeline/chat চওড়া আকারে স্বাভাবিক); phone mockup শুধু যখন voice-এ ফোনের কথা, তখন ডান স্তম্ভে।
- নিরাপদ margin: চারদিকে ≥5% width; text/card কখনো কিনারা ছোঁবে না।

---

## 7. Beat → element decision table

প্রতি beat-এ voice কী বলছে তার ওপর element; background scene সবসময় সেই দৃশ্য (§2)।

| Voice-এ যা | Background scene | Overlay element (live কাজ) |
|---|---|---|
| Hook / প্রশ্ন / বড় দাবি | বিষয়ের সবচেয়ে চেনা দৃশ্য | Kinetic hero text word-by-word + pill badge |
| ধাপ/ক্রম (প্রথমে, তারপর) | সেই ধাপের কাজের দৃশ্য | STEP pill pop + hero text + সংশ্লিষ্ট card build |
| কোম্পানি/পণ্যের নাম | সেই কোম্পানির জগতের দৃশ্য (logo নয়) | Official logo tile land (শুধু spoken কোম্পানি) + নাম kinetic |
| লেখা/prompt/নির্দেশ | লেখার পরিবেশ (ডেস্ক/স্ক্রিন-ঘেরা দৃশ্য) | Chat/prompt card-এ typing + caret |
| Voice/শব্দ/গান | রেকর্ডিং/শোনার দৃশ্য | Live waveform নড়া + voice chip select |
| সংখ্যা/%/বৃদ্ধি | সংখ্যার বিষয়ের দৃশ্য | Count-up + progress bar/ring ভরা |
| তালিকা/বৈশিষ্ট্য | তালিকার বিষয়ের দৃশ্য | Chip stagger, প্রতি নামে এক chip |
| বাছাই/সিদ্ধান্ত/click | বাছাইয়ের জায়গার দৃশ্য | Cursor এসে click → select highlight |
| Upload/file/ডকুমেন্ট | ফাইল/অফিসের দৃশ্য | Attachment card-এ file chip একে একে land |
| সতর্কতা/ভুল/ঝুঁকি | ঝুঁকির দৃশ্য | Orange pill + warning icon pop / strikethrough draw |
| সাফল্য/সম্পন্ন/ফলাফল | ফলাফলের দৃশ্য | 100% ring + checkmark pop + Download/result card |
| তুলনা (A বনাম B) | দুই পক্ষের দৃশ্য (split background) | দুই card পাশাপাশি, জয়ীতে tick / হারায় cross |
| সময়/অপেক্ষা/process | চলমান কাজের দৃশ্য | Timeline playhead চলা / generating progress |
| সমাপ্তি/CTA | চ্যানেলের বিষয়ের উজ্জ্বল দৃশ্য | Hero text + follow/subscribe button click |

এক beat-এ একটাই প্রধান element; দ্বিতীয় element শুধু সহায়ক (pill/chip)। Table-এর বাইরে element বানালে beat plan-এ কারণ লিখতে হবে।

---

## 8. Voice-sync ও অন্যান্য বাধ্যতামূলক নিয়ম

- **Exact match:** element/শব্দ voice-এর সেই শব্দেই আসবে (pre-cut −0.12s, entrance 0.26–0.32s-এ স্পষ্ট); caption/headline-এর শব্দ spoken শব্দের সঙ্গে মিলিয়ে word-timed যাচাই (v9.3)।
- **Spoken-logo only:** শুধু যে কোম্পানি/পণ্যের কথা বলা হচ্ছে তারই logo/icon; comparison beat-এ সব নাম spoken হতে হবে (v9.9 §4 assert)।
- **Zero-repeat ledger:** background, card সাজ, icon, decoration সাজ — সব fresh; ledger-এ name+hash+video/beat; duplicate = render বন্ধ (v9.9 §2)।
- **Transition:** smooth zoom/blur, slide/push, mask reveal, line-wipe (line মানেই reveal) — varied, পরপর একই নয় (v9.9 §3)।
- **Geometry/label:** arc/line stroke পথে, round cap অক্ষত (uniform scale), bar-এর ভেতরের label bar-এর ভেতরেই (v9.9 §1/§5)।
- **Voice untouched, export:** raw voice-এ কোনো filter/cut নয়; 1920×1080 30fps, measured ≥16 Mbps, tv-range yuv420p, AAC 320k, `*_UPLOAD.mp4` (v9.6)। Grain/noise texture নিষেধ।
- **Thumbnail:** studio-র editorial-collage standard-ই (host photo নয়), style যেটাই হোক।

---

## 9. Pre-render assert checklist (একটা fail = render নয়)

- [ ] **Script + timeline তৈরি** (§1) এবং beat plan-এ প্রতি beat-এর spoken words + সময় লেখা আছে।
- [ ] **Background coverage 100%:** প্রতি frame/beat-এ scene background আছে (generated প্রধান; stock হলে license-safe প্রমাণসহ), খালি/plain frame শূন্য; background দৃশ্য = voice-এর দৃশ্য।
- [ ] **Voice-sync:** প্রতি beat-এর headline/element spoken শব্দের সঙ্গে word-timed মিলেছে; pre-cut −0.12s।
- [ ] **Live animation:** প্রতি beat-এ ≥1 কাজের animation (typing/bar/count/click/waveform/playhead/checkmark); bobbing/static element শূন্য।
- [ ] **Zero-repeat ledger:** background/card/icon/decoration hash duplicate নেই — এই ভিডিওতে ও আগের সব ভিডিওর ledger-এর বিপরীতে।
- [ ] **Spoken-logo:** প্রতি beat-এ on-screen logo তালিকা = spoken নাম তালিকা।
- [ ] **Label overflow:** bar/chip/button-এর text মেপে ভেতরে বসানো (bbox assert, mid-animation সহ)।
- [ ] **Geometry/cap:** stroke পথে, round cap squashed/clipped নয়, uniform scale; start/mid/end audit frame দেখা হয়েছে।
- [ ] **Pacing:** beat avg ~3s, change প্রতি 2–3s, static >5s নেই, ≥13 episode/min, median interval ≤3.5s; beat merge নয়।
- [ ] **Transition:** varied, পরপর একই নয়, line মানেই wipe-reveal।
- [ ] **Audit frame:** 12–16টি preview frame (সব element ধরনসহ) চোখে দেখা; background দৃশ্য চেনা যায় + text পড়া যায় দুটোই।
- [ ] **Export:** native 1920 PNG frame, measured ≥16 Mbps, tv-range, AAC 320k, upload master নাম ঠিক।

---

## 10. নিষেধ তালিকা (Style 3-তে কখনো নয়)

1. খালি/plain/grid-only background frame।
2. Reference-এর frame/footage/asset/text copy, বা repo-তে reference media রাখা।
3. Bobbing/floating loop, মূর্তি-স্থির element, শুধু fade-in-এ শেষ animation।
4. License-অনিশ্চিত stock; watermark-সহ asset; একই background/card আবার ব্যবহার।
5. Unspoken কোম্পানির logo; generated scene-এর ভেতরে বানানো logo/text।
6. Style 1-এর obsidian/gold বা Style 2-এর paper-collage canvas Style 3 ভিডিওতে মেশানো (style মেশানো নিষেধ)।
7. Generic SaaS dashboard bento, fake news card (আসল webpage লাগলে live capture), skinny vertical strip।
8. Hind Siliguri/Noto Sans Bengali; grain/noise texture; voice processing/cut।
