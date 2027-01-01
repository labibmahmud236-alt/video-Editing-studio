# Style 3 — Live Animation Cookbook (v10.0, 2027-01-01)

> Style 3-এর প্রতিটি element **সত্যিকারের কাজ** করবে — type, bar ভরা, সংখ্যা ওঠা, cursor click, waveform নড়া। এই cookbook-এ প্রতিটি recipe-র timing/easing/voice-sync দেওয়া আছে। সব মান 1920×1080, 30fps ধরে; background scene law ও assert: `STYLE_GUIDE.md` §2/§9।
> Reference grammar থেকে শেখা, asset সব fresh — reference frame/footage copy নয়।

## সাধারণ motion নিয়ম

- **Easing:** প্রবেশে ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`), pop-এ হালকা overshoot (`cubic-bezier(0.34, 1.4, 0.64, 1)`, overshoot ≤6%), প্রস্থানে ease-in। Linear শুধু progress/playhead/waveform-এর চলমান অংশে।
- **Pre-cut:** beat শুরু spoken শব্দের **−0.12s** আগে; element 0.26–0.32s-এ স্পষ্ট/পড়ার মতো হবে।
- **এক beat = এক কাজ:** প্রধান animation voice-এর মধ্যে শুরু ও পরিণতি (click→select, typing→পূর্ণ লাইন, 0→লক্ষ্য) দেখাবে; তারপর element স্থির ধরে রাখা যায় সর্বোচ্চ beat শেষ পর্যন্ত — পরের beat-এ morph/exit, ঝুলিয়ে রাখা নয়।
- **SFX sync:** click/pop/whoosh studio WAV দিয়ে element-এর মুহূর্তে (SKILL.md SFX mapping-এর ধাঁচে), voice-এর নিচে; random filler নয়।

## নিষেধ তালিকা (কখনো নয়)

1. **Bobbing/floating loop** — element হালকা ওপরে-নিচে দুলিয়ে "জীবন্ত" দেখানো।
2. **মূর্তি-স্থির element** — fade/slide-in হয়ে পুরো beat নিশ্চল বসে থাকা, কোনো কাজ ছাড়া।
3. শুধু background Ken Burns-কে animation ধরা; overlay নিশ্চল।
4. একই entrance/transition পরপর দুই beat-এ; spin/glitch/rainbow effect।
5. Progress/count এমনভাবে চালানো যাতে voice-এর সংখ্যার আগেই শেষ বা পরে শেষ হয়।
6. Cursor ছাড়া button নিজে নিজে press হওয়া (click-এর কারণ দেখাতেই হবে), বা click-এর পর UI-তে কোনো প্রতিক্রিয়া না হওয়া।

---

## Recipe 1 — Kinetic word reveal (hero text)

- গঠন: pill badge → ছোট ধূসর lead-in → বিশাল hero (কালো + blue-gradient key word)।
- Timing: pill pop 0.30s (scale 0.8→1, overshoot); lead-in fade+rise 8px, 0.30s; hero শব্দ ধরে ধরে — প্রতি শব্দ blur 12px→0 + slide-up 24px + fade, 0.35s, stagger 0.09–0.14s, **voice-এর শব্দের মুহূর্তে** (শব্দ আগে এলে অপেক্ষা, পরে নয়)।
- Key word-এ gradient; জোরের শব্দে একবার scale-pulse 1.00→1.04→1.00 (0.25s) spoken stress-এ।
- Exit: পরের beat-এ slide/blur-out 0.30s বা zoom transition-এর অংশ।

## Recipe 2 — Cursor click (বাছাই/সিদ্ধান্ত)

- Cursor frame-এর কিনারা/আগের অবস্থান থেকে বাঁকা পথে (quadratic bezier) target-এ আসে 0.55–0.80s ease-in-out; target-এ hover-এ button/chip হালকা highlight (0.15s)।
- Click: cursor scale 1→0.85→1 (0.18s) + ripple ring ছড়ায় (0→48px, fade, 0.40s) + click SFX; সঙ্গে সঙ্গে UI প্রতিক্রিয়া — chip select (রঙ ভরে + tick), card খোলে, বা নতুন element land করে।
- Click মুহূর্ত voice-এর সিদ্ধান্তের শব্দে; cursor তারপর সরে যায়/মিলিয়ে যায়, পর্দায় ঝুলে থাকে না।

## Recipe 3 — Typing animation (prompt/chat/script)

- Glass card build-এর পর (Recipe 6) ভেতরে অক্ষর ধরে type: 28–45 অক্ষর/সেকেন্ড (voice-এর বর্ণনার গতির সঙ্গে মিলিয়ে, লাইন শেষ হবে voice-এর বাক্য শেষের সঙ্গে), blinking caret (0.53s cycle), "+ Typing" status chip সবুজ।
- Bangla text type হলে অক্ষর/যুক্তাক্ষর ভাঙবে না — grapheme cluster ধরে reveal; অর্ধেক যুক্তাক্ষর দেখানো নিষেধ।
- শেষে send/generate button-এ cursor click (Recipe 2) বা button নিজে সক্রিয় হয়ে পরের card-এ রূপ নেয়।

## Recipe 4 — Progress bar / % count-up

- Bar: track হালকা ধূসর, fill blue gradient (বা semantic রঙ), width 0→লক্ষ্য 1.0–1.6s ease-out; % সংখ্যা একই progress-এ count-up (সংখ্যা আর bar কখনো আলাদা গতিতে নয়), hero সংখ্যা 110–150px।
- Ring variant: stroke-dashoffset দিয়ে বৃত্ত ভরে, মাঝখানে %; 100% হলে রঙ সবুজ + checkmark pop (Recipe 8)।
- Voice সংখ্যা বললে count ঠিক সেই শব্দে লক্ষ্যে পৌঁছাবে; মাঝপথে থামা (যেমন 25%/10%) হলে voice-এর থামার জায়গাতেই থামবে।
- Label bar-এর ভেতরে থাকলে bbox assert (mid-grow সহ); না আঁটলে বাইরে leader দিয়ে।

## Recipe 5 — Live waveform (voice/শব্দ)

- নীল rounded bar সারি (প্রতি bar 6–10px চওড়া, gap 6px), উচ্চতা voice amplitude অনুযায়ী প্রতি frame বদলায় (আসল audio থেকে envelope নেওয়া উত্তম; নইলে seeded pseudo-random, কথার ছন্দে)। ডানদিকে dotted tail (আসন্ন অংশ)।
- Voice থামলে waveform-ও শান্ত (ছোট bar); একটানা একই উচ্চতায় দোলা নিষেধ — এটা bobbing-এরই রূপ।
- Voice chip select (Recipe 7) + Generate click-এর সঙ্গে মিলিয়ে চালানো যায়।

## Recipe 6 — Glass card build (timeline/chat/TTS/upload/result)

- Card প্রবেশ: slide-up 32px + fade + scale 0.96→1, 0.45s ease-out, shadow নরম।
- ভেতরের অংশ **ক্রমে build** হয়, একসঙ্গে ছবির মতো আসে না: header (0.0s) → body rows/chips stagger 0.10–0.15s → footer button (শেষে) → তারপর card-এর কাজ শুরু (typing/playhead/progress/click)।
- Timeline card: track bar রঙিন খণ্ডে সাজে, playhead বাঁ→ডান চলে beat জুড়ে, timecode গোনে।
- Upload card: file chip একে একে land (pop) + নাম/সাইজ, শেষে সবুজ tick।
- Card exit: shrink-to-corner / slide-out / zoom-through 0.35–0.50s; পরের card একই জায়গায় এলে morph (আকার বদলে) উত্তম।

## Recipe 7 — Chip stagger (তালিকা/বৈশিষ্ট্য/file)

- Chip (pill, icon+label) একে একে pop/slide-in, stagger 0.12–0.20s, **প্রতি chip voice-এর সেই নামে**; আসার ক্রম = বলার ক্রম।
- Select হওয়া chip: রঙ ভরে (blue/green) + ছোট tick pop; বাতিল chip: ধূসর + লাল cross/strikethrough।
- Chip সারি wrap হলে layout আগে থেকে ঠিক (আসার সময় লাফালাফি নয়); label chip-এর ভেতরে মেপে বসানো।

## Recipe 8 — Checkmark / cross pop (verdict)

- বৃত্ত আঁকা (stroke draw 0.35s) → tick draw-on (0.30s, round cap অক্ষত, uniform scale) → হালকা scale-pop 1.00→1.08→1.00; সবুজ `#22C55E`। Cross: লাল × দুই stroke-এ একইভাবে।
- Voice-এর রায়ের শব্দে সম্পূর্ণ হবে; সঙ্গে pop SFX।
- Warning variant: orange triangle + "!" pop (scale overshoot), IMPORTANT pill আগে আসে।

## Recipe 9 — STEP pill / badge land

- STEP/IMPORTANT/FINAL pill: ওপর থেকে drop+pop 0.35s overshoot, তারপর hero text (Recipe 1)। ধাপ বদলালে pill সংখ্যা count/flip হয়ে বদলায় (01→02), পুরো card আবার বানানো নয়।
- Category pill badge (top-left) ভিডিও জুড়ে থাকতে পারে, কিন্তু প্রতি chapter-এ text বদলায়; নিশ্চল সাজ হিসেবে গণনা হবে না — beat-এর কাজ আলাদা লাগবেই।

## Recipe 10 — Smooth zoom transition (scene বদল)

- Zoom-in through: পুরনো frame scale 1.00→1.12 + blur 0→8px + fade, নতুন frame scale 0.94→1.00 + blur 8px→0, মোট 0.45–0.65s, background scene-সহ একসঙ্গে (background হঠাৎ কাটবে না, গলে বদলাবে)।
- বিকল্প: slide/push (0.40s), mask reveal (বৃত্ত/card আকারে খোলা), line-wipe (line এগোনোর পেছনে নতুন frame reveal — line একা উঠে শেষ নয়)।
- পরপর একই transition নয়; transition type beat plan-এ লিখে assert।

## Recipe 11 — Strikethrough / বাতিল

- ভুল/পুরনো শব্দ ধূসর হয় (0.25s) + লাল দাগ বাঁ→ডান draw-on 0.40s (round cap, stroke পথে) voice-এর "না/ভুল/বাদ" শব্দে; পাশে সঠিকটা kinetic reveal-এ আসে।

## Recipe 12 — Icon hero / logo land

- বড় glossy icon tile (play/warning/download/app) কেন্দ্র বা ডান স্তম্ভে scale-pop 0.45s + glow; তারপর icon-এর কাজ: play চাপ পড়ে, download arrow নিচে নেমে tray-তে ঢোকে, warning ঝলকায় একবার।
- Company logo: সাদা tile-এ official logo, spoken নামে land (stagger 0.4–0.8s তালিকায়); শুধু spoken কোম্পানি (assert)।

---

## Beat-ভিত্তিক যাচাই (render-এর আগে)

প্রতি beat-এর জন্য beat plan-এ লিখতে হবে: কোন recipe, শুরু কোন spoken শব্দে, পরিণতি কী, transition কোনটা। Audit frame-এ start/mid/end দেখে যাচাই: animation মাঝপথে সত্যিই কাজ করছে (অর্ধেক type হওয়া লাইন, অর্ধেক ভরা bar, পথে cursor) — শুধু শেষ অবস্থার ছবি নয়। Bobbing/static পেলে সেই beat আবার বানাতে হবে।
