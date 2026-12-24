"""
Script to build comprehensive sound_effects_catalog.json and AI_SFX_PROMPT_SHEET.md
for all 100 sound effects.
"""

import json
import os

with open("manifest.json", "r", encoding="utf-8") as f:
    items = json.load(f)

category_map = {
    1: {"code": "A", "bn": "Whoosh ও Swipe (১–১২)", "en": "Whoosh & Swipe"},
    2: {"code": "B", "bn": "Transition (১৩–২২)", "en": "Transition"},
    3: {"code": "C", "bn": "UI ক্লিক ও পপ (২৩–৩৬)", "en": "UI Click & Pop"},
    4: {"code": "D", "bn": "টেক্সট ও টাইটেল (৩৭–৪৬)", "en": "Text & Title"},
    5: {"code": "E", "bn": "ইমপ্যাক্ট ও হিট (৪৭–৫৬)", "en": "Impact & Hit"},
    6: {"code": "F", "bn": "অবজেক্ট আসা-যাওয়া (৫৭–৬৬)", "en": "Object Motion"},
    7: {"code": "G", "bn": "সাকসেস ও নোটিফিকেশন (৬৭–৭৪)", "en": "Success & Notification"},
    8: {"code": "H", "bn": "রাইজার ও টেনশন (৭৫–৮২)", "en": "Riser & Tension"},
    9: {"code": "I", "bn": "ডেটা ও চার্ট (৮৩–৯০)", "en": "Data & Chart"},
    10: {"code": "J", "bn": "জাদু, আইডিয়া ও টেক (৯১–৯৬)", "en": "Magic, Idea & Tech"},
    11: {"code": "K", "bn": "স্টোরি ও আউট্রো (৯৭–১০০)", "en": "Story & Outro"}
}

# Detailed prompt mappings engineered for Text-to-Audio models (ElevenLabs, AudioCraft, Stable Audio)
ai_prompts = {
    "whoosh_soft": {
        "prompt": "Soft airy whoosh sound effect, gentle silky air pass-by, smooth whoosh for clean UI motion graphic, subtle studio recording, high fidelity, 48kHz, isolated on silence",
        "tags": ["whoosh", "soft", "ui", "motion graphics", "clean"]
    },
    "whoosh_fast": {
        "prompt": "Fast sharp whip whoosh swipe, quick crisp air movement, swift passing swoosh sound effect, punchy high-end airy swish, isolated foley",
        "tags": ["whoosh", "fast", "swipe", "sharp", "crisp"]
    },
    "whoosh_deep": {
        "prompt": "Deep cinematic whoosh with rich sub-bass low end, smooth airy tail, trailer style pass-by swoosh, low frequency rumble whoosh, 24-bit studio audio",
        "tags": ["whoosh", "deep", "cinematic", "sub-bass", "trailer"]
    },
    "whoosh_reverse": {
        "prompt": "Reverse whoosh building up into a soft organic finish, suction swell, rising airy vortex crescendo fading gracefully, clean transition sound effect",
        "tags": ["reverse", "whoosh", "riser", "swell", "transition"]
    },
    "whoosh_tiny": {
        "prompt": "Very light delicate air swish sound effect, tiny quick micro-whoosh, subtle minimalist UI swipe, high frequency air flutter, pristine sound design",
        "tags": ["tiny", "swish", "micro", "ui", "delicate"]
    },
    "slide_in": {
        "prompt": "Smooth UI panel sliding into view with a soft gentle settling acoustic thud at the end, modern app interface motion sound, sleek, isolated",
        "tags": ["slide", "ui", "panel", "interface", "app"]
    },
    "slide_out": {
        "prompt": "Smooth modern UI panel sliding out of screen, soft fading airy whoosh tail, clean dismissal sound effect, minimalist digital product audio",
        "tags": ["slide out", "dismiss", "ui", "airy", "clean"]
    },
    "zoom_in": {
        "prompt": "Whoosh zooming rapidly toward camera, rising pitch whoosh with soft cushioned landing, camera motion sound effect, modern cinematic video transition",
        "tags": ["zoom in", "whoosh", "rising pitch", "camera", "motion"]
    },
    "zoom_out": {
        "prompt": "Whoosh pulling away into distance, smooth falling pitch swoosh, camera pulling back, expanding spatial stereo field, clean motion sound effect",
        "tags": ["zoom out", "falling pitch", "spatial", "motion", "transition"]
    },
    "spin_whoosh": {
        "prompt": "Fast rotational spinning whoosh, circular stereo swirl, whirlwind pass-by, 3D rotating air vortex sound effect, dynamic panning",
        "tags": ["spin", "rotation", "swirl", "vortex", "stereo"]
    },
    "double_whoosh": {
        "prompt": "Two quick whooshes in rapid succession, left-to-right stereo panning, crisp double swipe air cuts, sharp dynamic motion sound effect",
        "tags": ["double", "whoosh", "stereo", "swipe", "dynamic"]
    },
    "whoosh_sparkle": {
        "prompt": "Soft airy whoosh transitioning into a glittering magical sparkle tail, high pitched crystalline dust chime, fairy dust shimmer sound effect",
        "tags": ["whoosh", "sparkle", "glitter", "chime", "magic"]
    },
    "trans_glitch": {
        "prompt": "Short modern digital glitch transition, subtle data stutter, bitcrush audio burst, futuristic cyber glitch sound effect, clean UI transition",
        "tags": ["glitch", "digital", "stutter", "cyber", "transition"]
    },
    "trans_liquid": {
        "prompt": "Smooth liquid splash transition, soft watery droplet whoosh, gentle clean water splash, organic fluid motion sound effect",
        "tags": ["liquid", "water", "splash", "fluid", "droplet"]
    },
    "trans_page_flip": {
        "prompt": "Clean tactile paper page flip, crisp book page turning sound effect, soft paper friction with subtle air swish, realistic foley",
        "tags": ["page flip", "paper", "book", "foley", "clean"]
    },
    "trans_shutter": {
        "prompt": "Modern mechanical camera shutter click with soft aperture whoosh, crisp DSLR photo snapshot sound effect, premium photography UI",
        "tags": ["camera", "shutter", "click", "snapshot", "modern"]
    },
    "trans_wipe": {
        "prompt": "Smooth screen wipe transition swoosh with delicate crystalline shimmer, video editing cut transition sound effect, modern motion graphics",
        "tags": ["wipe", "screen", "swoosh", "shimmer", "video"]
    },
    "trans_blur": {
        "prompt": "Soft blurry airy swell transition, warm ambient pad whoosh fading out quietly into silence, dreamy video blur transition sound effect",
        "tags": ["blur", "airy", "swell", "dreamy", "ambient"]
    },
    "trans_dissolve": {
        "prompt": "Gentle shimmering dissolve transition, soft glassy texture, ethereal particulate decay sound effect, cinematic cut sound",
        "tags": ["dissolve", "glassy", "shimmer", "ethereal", "transition"]
    },
    "trans_bass_drop": {
        "prompt": "Airy whoosh transitioning into a deep warm cinematic sub-bass drop, 808 sub impact decay, modern trailer transition sound effect",
        "tags": ["bass drop", "sub-bass", "cinematic", "whoosh", "trailer"]
    },
    "trans_ink": {
        "prompt": "Ink droplet spreading across porous watercolor paper, gentle organic fluid bloom, soft capillary whoosh sound effect",
        "tags": ["ink", "paper", "fluid", "bloom", "organic"]
    },
    "trans_scene_change": {
        "prompt": "Elegant cinematic scene change swoosh ending on a warm uplifting major harmonic chord tone, television documentary cut sound effect",
        "tags": ["scene change", "swoosh", "warm tone", "chord", "elegant"]
    },
    "click_soft": {
        "prompt": "Soft clean UI button click sound effect, rounded smooth haptic feedback click, Apple iOS style minimalist interface sound, isolated",
        "tags": ["click", "ui", "soft", "haptic", "minimal"]
    },
    "click_mech": {
        "prompt": "Crisp tactile mechanical switch button click, tight satisfying keyboard microswitch snap, gaming mouse click sound effect",
        "tags": ["mechanical", "click", "tactile", "switch", "crisp"]
    },
    "toggle_on": {
        "prompt": "Smooth toggle switch turning on, crisp light snap with an ascending bright two-tone chime, modern smartphone UI toggle sound",
        "tags": ["toggle on", "switch", "bright", "chime", "ui"]
    },
    "toggle_off": {
        "prompt": "Smooth toggle switch turning off, crisp gentle snap with a soft descending two-tone cue, minimalist mobile UI sound effect",
        "tags": ["toggle off", "switch", "soft", "ui", "mobile"]
    },
    "button_press": {
        "prompt": "Satisfying soft button press and release, subtle dual acoustic click of mechanical push button depression and rebound, UI audio",
        "tags": ["button", "press", "release", "tactile", "ui"]
    },
    "pop_bubble": {
        "prompt": "Cute round bubble pop sound effect, cheerful water bubble bursting, clean buoyant pop for playful mobile app interface",
        "tags": ["bubble", "pop", "cute", "playful", "water"]
    },
    "pop_soft": {
        "prompt": "Soft rounded pop sound effect, warm gentle acoustic plop, minimalist notification pop, pleasant interface audio",
        "tags": ["pop", "soft", "warm", "rounded", "gentle"]
    },
    "tap": {
        "prompt": "Light tactile finger tap on smartphone glass screen, subtle glass tap transient, touch screen interaction sound effect",
        "tags": ["tap", "glass", "screen", "touch", "finger"]
    },
    "tick_notify": {
        "prompt": "Tiny crisp wooden tick sound effect for list item appearing on screen, micro tick transient, minimalist notification UI",
        "tags": ["tick", "notify", "crisp", "list", "micro"]
    },
    "hover_tick": {
        "prompt": "Subtle airy hover tick sound effect, ultra minimal mouse cursor hover over button, light high frequency UI tick",
        "tags": ["hover", "tick", "subtle", "cursor", "minimal"]
    },
    "slider_move": {
        "prompt": "Smooth UI slider moving across track with fast delicate micro-ticks, tactile volume slider dragging sound effect",
        "tags": ["slider", "drag", "ticks", "smooth", "ui"]
    },
    "checkbox": {
        "prompt": "Clean checkbox checkmark sound effect, crisp check tick accompanied by a small bright harmonic bell ping, task completion",
        "tags": ["checkbox", "check", "tick", "ping", "ui"]
    },
    "key_single": {
        "prompt": "Single soft mechanical keyboard keypress sound effect, lubed linear switch clack, clean typing foley isolated on silence",
        "tags": ["keyboard", "key", "typing", "clack", "foley"]
    },
    "typing_burst": {
        "prompt": "Quick burst of soft mechanical keyboard typing, 6 fast rhythmic keystrokes, muffled satisfying typing on desk",
        "tags": ["typing", "keystrokes", "keyboard", "burst", "office"]
    },
    "text_pop": {
        "prompt": "Animated text popping onto screen, soft buoyant pop paired with a short airy swish, motion graphic typography sound effect",
        "tags": ["text pop", "typography", "swish", "motion", "ui"]
    },
    "typewriter": {
        "prompt": "Vintage mechanical typewriter typing a short line of letters with metallic clatter, ending with a crisp carriage return bell ding",
        "tags": ["typewriter", "vintage", "mechanical", "bell ding", "foley"]
    },
    "title_reveal": {
        "prompt": "Cinematic documentary title card reveal sound effect, deep soft sub impact paired with a wide shimmering ethereal pad tail",
        "tags": ["title reveal", "cinematic", "sub impact", "shimmer", "trailer"]
    },
    "letters_tick": {
        "prompt": "Text letters appearing one by one on screen with fast rhythmic tiny mechanical clicks, typewriter HUD readout sound effect",
        "tags": ["letters", "tick", "typewriter", "hud", "text"]
    },
    "subtitle_swish": {
        "prompt": "Subtle gentle swish for lower-third subtitle bar sliding onto video screen, soft airy motion graphic wipe sound",
        "tags": ["subtitle", "lower-third", "swish", "video editing", "motion"]
    },
    "highlight_marker": {
        "prompt": "Felt-tip highlighter marker swiping smoothly across paper, soft squeak-free fibrous friction sound effect, study document foley",
        "tags": ["highlighter", "marker", "paper", "swipe", "foley"]
    },
    "underline_draw": {
        "prompt": "Quick pen or pencil drawing a sharp line under text on paper, crisp graphite stroke friction sound effect",
        "tags": ["underline", "pencil", "pen", "draw", "paper"]
    },
    "text_glitch": {
        "prompt": "Digital text glitch flicker sound effect, subtle electrical micro-stutter, cyberpunk title card glitch, short and tasteful",
        "tags": ["text glitch", "flicker", "cyberpunk", "digital", "stutter"]
    },
    "word_slam": {
        "prompt": "Bold dynamic word slamming onto screen, punchy acoustic hit with tight sub-kick and short reverberant tail, youtube edit sound",
        "tags": ["word slam", "punchy", "hit", "impact", "youtube"]
    },
    "text_shimmer": {
        "prompt": "Text gently fading out with a delicate glassy celestial shimmer, fairy dust sparkles decaying smoothly, title transition",
        "tags": ["text shimmer", "glassy", "celestial", "sparkle", "fade"]
    },
    "thud_soft": {
        "prompt": "Soft low acoustic thud, warm rounded pillow-like impact, gentle minimal bass bump, clean foley sound effect",
        "tags": ["thud", "soft", "warm", "low", "minimal"]
    },
    "bass_hit": {
        "prompt": "Deep clean cinematic bass hit, solid punchy sub transient with short smooth decay, modern movie trailer impact sound effect",
        "tags": ["bass hit", "sub bass", "cinematic", "punch", "trailer"]
    },
    "boom_big": {
        "prompt": "Massive cinematic explosion boom, deep sub-rumble shockwave with 3-second spacious stereo reverb tail, blockbuster sound effect",
        "tags": ["boom", "explosion", "cinematic", "reverb", "sub rumble"]
    },
    "impact_tail": {
        "prompt": "Medium cinematic trailer impact with a smooth diffuse reverb tail, elegant movie hit, clean punch without harsh distortion",
        "tags": ["impact", "tail", "reverb", "trailer", "cinematic"]
    },
    "punch": {
        "prompt": "Tight punchy acoustic hit, dry fast transient strike, boxing body punch impact sound effect, isolated on black silence",
        "tags": ["punch", "strike", "dry", "fast", "impact"]
    },
    "stamp": {
        "prompt": "Rubber stamp firmly thumping onto paper document, solid satisfying desk stamp impact with subtle ink suction foley",
        "tags": ["stamp", "rubber", "paper", "thump", "office"]
    },
    "drum_hit": {
        "prompt": "Single majestic cinematic orchestral taiko drum hit, deep resonating drum skin vibration decaying in a large hall with reverb",
        "tags": ["drum hit", "taiko", "orchestral", "cinematic", "hall reverb"]
    },
    "whoosh_impact": {
        "prompt": "Fast rushing whoosh swoosh landing directly into a solid heavy impact, seamless cinematic action transition sound effect",
        "tags": ["whoosh impact", "swoosh", "landing", "cinematic", "action"]
    },
    "glass_tap": {
        "prompt": "Elegant crystal wine glass tap with a metal spoon, clean bright high-frequency ring with pure resonant sustain, luxury toast",
        "tags": ["glass tap", "crystal", "ring", "toast", "bright"]
    },
    "metal_clang_soft": {
        "prompt": "Soft warm metallic clang sound effect, subtle brass chime strike, short non-harsh metallic strike with sweet overtone ring",
        "tags": ["metal", "clang", "brass", "chime", "soft"]
    },
    "obj_pop_in": {
        "prompt": "3D cartoon object popping onto screen with a buoyant soft pop and delicate magical sparkle chime, animation sound effect",
        "tags": ["pop in", "object", "sparkle", "animation", "cute"]
    },
    "obj_bounce": {
        "prompt": "Cute soft rubber ball bounce landing, two gentle elastic bounces on a wooden floor, playful game audio sound effect",
        "tags": ["bounce", "elastic", "rubber", "cute", "landing"]
    },
    "obj_boing": {
        "prompt": "Gentle musical spring boing sound effect, playful elastic pitch bend with subtle vibrato, warm and whimsical cartoon sound",
        "tags": ["boing", "spring", "elastic", "playful", "whimsical"]
    },
    "obj_scale_up": {
        "prompt": "Object quickly scaling up in size, rising frequency pop with a bright celebratory chime tail, user interface reward sound",
        "tags": ["scale up", "zoom", "pop", "chime", "reward"]
    },
    "card_drop": {
        "prompt": "Single playing card dropping flat onto a wooden table, soft clean cardboard slap with subtle air cushion settle, card game foley",
        "tags": ["card drop", "playing card", "table", "foley", "slap"]
    },
    "card_flip": {
        "prompt": "Playing card quickly flipping over, crisp paper friction flick with gentle air swish, poker card game sound effect",
        "tags": ["card flip", "paper", "flick", "swish", "game"]
    },
    "items_stack": {
        "prompt": "Several small plastic or wooden tiles stacking rapidly on top of each other, fast rhythmic light clicks and taps, inventory sound",
        "tags": ["stacking", "tiles", "clicks", "taps", "inventory"]
    },
    "paper_slide": {
        "prompt": "Single smooth sheet of heavy paper sliding swiftly across a wooden desk, clean realistic paper glide foley",
        "tags": ["paper slide", "glide", "desk", "foley", "smooth"]
    },
    "coin_drop": {
        "prompt": "Single shiny metallic coin dropping onto hard floor, crisp metallic clink bouncing and spinning before settling to rest",
        "tags": ["coin drop", "metal", "spin", "clink", "casino"]
    },
    "object_vanish": {
        "prompt": "Object disappearing with a soft reverse pitch pop into a fading cloud of sparkling fairy dust, magical vanish sound effect",
        "tags": ["vanish", "disappear", "magic", "sparkle", "reverse"]
    },
    "success_chime": {
        "prompt": "Bright elegant success chime, two gentle uplifting rising notes (G to C) played on a crystal celesta with lush soft reverb",
        "tags": ["success", "chime", "rising", "celesta", "achievement"]
    },
    "ding": {
        "prompt": "Single pristine glassy bell ding, high pitch pure harmonic resonance, premium luxury hotel front desk service bell sound effect",
        "tags": ["ding", "bell", "glassy", "service", "premium"]
    },
    "level_complete": {
        "prompt": "Short celebratory completion jingle, 4 uplifting gentle bell notes arpeggio, clean mobile game level victory sound effect, no background music",
        "tags": ["level complete", "victory", "jingle", "arpeggio", "game"]
    },
    "error_soft": {
        "prompt": "Soft gentle error buzz sound effect, warm low two-tone descending electronic blip, polite non-jarring user error alert",
        "tags": ["error", "soft", "buzz", "alert", "ui"]
    },
    "warning": {
        "prompt": "Subtle warning alert tone, two short soft electronic beeps, clean minimalist dashboard caution alert sound effect",
        "tags": ["warning", "caution", "beeps", "alert", "dashboard"]
    },
    "notify_bell": {
        "prompt": "Smooth modern smartphone notification bell, two warm ascending marimba bell tones, elegant iOS message alert chime",
        "tags": ["notification", "bell", "smartphone", "marimba", "alert"]
    },
    "message_in": {
        "prompt": "Incoming chat message received sound effect, friendly waterdrop bubble pop followed by a tiny bright bell chime",
        "tags": ["message in", "chat", "bubble", "chime", "incoming"]
    },
    "checkmark_done": {
        "prompt": "Task completed checkmark sound effect, crisp check tick blossoming into a tiny celestial sparkle chime, productivity app sound",
        "tags": ["checkmark", "done", "complete", "tick", "sparkle"]
    },
    "riser_short": {
        "prompt": "Short smooth 2-second audio riser building tension, rising pitch synthesizer tone layered with filtered rushing white noise, trailer build",
        "tags": ["riser", "short", "tension", "build-up", "trailer"]
    },
    "riser_long": {
        "prompt": "Epic 5-second cinematic riser, slow menacing pitch rise building immense tension, cutting abruptly into complete silence before a drop",
        "tags": ["riser", "long", "cinematic", "drop", "suspense"]
    },
    "riser_tension": {
        "prompt": "Subtle dark tension swell, deep ominous low ambient drone rising slowly in intensity, psychological thriller horror suspense sound effect",
        "tags": ["tension", "swell", "ominous", "drone", "suspense"]
    },
    "reverse_cymbal": {
        "prompt": "Soft reverse crash cymbal swell crescendo, smooth rushing metallic wash building up and ending crisply on the beat",
        "tags": ["reverse cymbal", "swell", "crash", "metallic", "crescendo"]
    },
    "heartbeat": {
        "prompt": "Slow rhythmic human heartbeat sound effect, 4 deep muffled sub-bass thumps (lub-dub), cinematic tense medical suspense audio",
        "tags": ["heartbeat", "pulse", "sub-bass", "suspense", "medical"]
    },
    "drone_swell": {
        "prompt": "Low warm ambient synthesizer drone swelling slowly and majestically, rich harmonic pad crescendo fading gracefully into the room",
        "tags": ["drone swell", "ambient", "warm", "pad", "cinematic"]
    },
    "clock_tick": {
        "prompt": "Clean antique wall clock ticking steadily, 6 precise rhythmic tick-tock escapement mechanism clicks in a quiet room",
        "tags": ["clock", "ticking", "time", "tick-tock", "foley"]
    },
    "drum_roll": {
        "prompt": "Short soft orchestral snare drum roll accelerating and building in volume, classic circus suspense drum roll leading up to an accent",
        "tags": ["drum roll", "snare", "crescendo", "suspense", "circus"]
    },
    "counter_tick": {
        "prompt": "Fast numerical counter ticking rapidly upward, sequence of 14 tiny clean mechanical clicks like a spinning odometer or scoreboard",
        "tags": ["counter", "numbers", "score", "odometer", "ticks"]
    },
    "number_roll": {
        "prompt": "Slot machine mechanical number reel spinning and decelerating, rapid clicks slowing down to a clean solid lock stop",
        "tags": ["number roll", "slot reel", "decelerate", "clicks", "casino"]
    },
    "bar_grow": {
        "prompt": "Infographic chart bar animating and growing upward, smooth rising pitch synthesizer sweep with airy acoustic texture",
        "tags": ["bar grow", "chart", "infographic", "rising", "motion"]
    },
    "line_draw": {
        "prompt": "Thin digital line drawing across screen, light airy sweeping tone with subtle pen on glass friction sound effect",
        "tags": ["line draw", "chart", "graph", "sweep", "ui"]
    },
    "progress_fill": {
        "prompt": "Loading progress bar smoothly filling to 100%, smooth ascending audio sweep ending with a cheerful clean confirmation ping",
        "tags": ["progress bar", "fill", "loading", "ping", "confirmation"]
    },
    "radar_ping": {
        "prompt": "Submarine sonar radar ping sound effect, pure high sine wave pulse echoing and decaying through vast deep underwater acoustic space",
        "tags": ["radar", "sonar", "ping", "submarine", "underwater"]
    },
    "scan_sweep": {
        "prompt": "Futuristic high-tech HUD scanning sweep, sweeping sci-fi laser frequency modulation, holographic interface scanner sound effect",
        "tags": ["scan", "sweep", "sci-fi", "hud", "futuristic"]
    },
    "loading_pulse": {
        "prompt": "Soft rhythmic loading pulses, three gentle melodic heartbeats of energy, clean modern web application waiting indicator audio",
        "tags": ["loading", "pulse", "rhythm", "app", "ui"]
    },
    "magic_sparkle": {
        "prompt": "Magical fairy sparkle shimmer, cascading glittering chimes and crystalline stardust, enchanting fantasy spell sound effect",
        "tags": ["magic", "sparkle", "glitter", "chimes", "fantasy"]
    },
    "idea_bulb": {
        "prompt": "Cartoon light bulb turning on over head, brief electrical filament buzz bursting into a bright eureka chime ping, innovative concept",
        "tags": ["idea", "light bulb", "eureka", "ping", "buzz"]
    },
    "thought_bubble": {
        "prompt": "Thought bubble appearing, three tiny cheerful buoyant bubble pops followed by a delicate daydream shimmer sound effect",
        "tags": ["thought bubble", "bubble pop", "daydream", "cartoon", "cute"]
    },
    "thought_whoosh": {
        "prompt": "Dreamy airy swirl of subconscious thoughts, soft floating harmonic vortex, ethereal whoosh into memory or flashback",
        "tags": ["thought whoosh", "dreamy", "floating", "flashback", "vortex"]
    },
    "tech_hum": {
        "prompt": "Subtle futuristic server room tech hum, clean electrical power grid oscillation, low sci-fi reactor ambient sound effect",
        "tags": ["tech hum", "server", "reactor", "sci-fi", "ambient"]
    },
    "glow_pulse": {
        "prompt": "Warm glowing orb energy pulse, smooth sinusoidal swelling of radiant light, ambient fantasy magic aura sound effect",
        "tags": ["glow", "pulse", "warm", "energy", "aura"]
    },
    "door_open": {
        "prompt": "Subtle wooden cottage door opening gently with a light authentic hinge creak and soft latch click, realistic atmospheric foley",
        "tags": ["door open", "creak", "wood", "latch", "foley"]
    },
    "footsteps": {
        "prompt": "Calm steady footsteps walking in leather dress shoes across polished hardwood floor, 6 footsteps in quiet interior room, realistic foley",
        "tags": ["footsteps", "walking", "shoes", "hardwood", "foley"]
    },
    "outro_chime": {
        "prompt": "Warm gentle ending chime, rich acoustic major 9th chord ringing out softly with a peaceful final resolution, video outro sound effect",
        "tags": ["outro", "chime", "warm", "peaceful", "ending"]
    },
    "logo_sting": {
        "prompt": "Premium brand logo intro sting, short airy whoosh leading into a solid soft bass hit, blooming into a glittering crystalline corporate chime",
        "tags": ["logo sting", "ident", "brand", "intro", "corporate"]
    }
}

enriched_items = []
for item in items:
    cat_info = category_map.get(item["category_num"], {"code": "?", "bn": item["category_name"], "en": item["category_name"]})
    sfx_id = item["id"]
    ai_data = ai_prompts.get(sfx_id, {
        "prompt": f"{item['desc_en']}, high quality studio sound effect, 48kHz, isolated on silence",
        "tags": [sfx_id, "sfx", "audio"]
    })
    
    enriched = {
        "index": item["index"],
        "id": sfx_id,
        "filename": item["filename"],
        "rel_path": item["rel_path"],
        "category_num": item["category_num"],
        "category_code": cat_info["code"],
        "category_title_bn": cat_info["bn"],
        "category_title_en": cat_info["en"],
        "duration": item["duration"],
        "duration_str": f"{item['duration']:.1f}s" if item["duration"] >= 1.0 else f"{item['duration']}s",
        "desc_en": item["desc_en"],
        "desc_bn": item["desc_bn"],
        "ai_prompt": ai_data["prompt"],
        "negative_prompt": "music, melody, singing, talking, human speech, loud harsh distortion, clipping, tape hiss, low bitrate, mono noise",
        "tags": ai_data["tags"]
    }
    enriched_items.append(enriched)

# Write enriched catalog JSON
with open("sound_effects_catalog.json", "w", encoding="utf-8") as f:
    json.dump(enriched_items, f, indent=2, ensure_ascii=False)

print(f"Generated sound_effects_catalog.json with {len(enriched_items)} enriched items.")

# Generate AI_SFX_PROMPT_SHEET.md
md_lines = [
    "# 🎙️ 100 AI Generated Sound Effects — Master Prompt & Catalog Sheet",
    "",
    "> **Studio Production Grade SFX Suite** — Formatted for ElevenLabs SFX, Stable Audio, AudioCraft / AudioGen, Suno & Udio.",
    "> All 100 sound effect files have been procedurally synthesized in **44.1kHz / 24-bit Stereo WAV** and are ready to play or download directly in the `audio/` directory or interactive player.",
    "",
    "---",
    "",
    "## 📑 সূচিপত্র (Table of Contents)",
    ""
]

for cat_num, cat_info in category_map.items():
    md_lines.append(f"- [**{cat_info['code']}. {cat_info['bn']}**](#category-{cat_info['code'].lower()}-{cat_info['en'].lower().replace(' ', '-').replace('&', 'and')})")

md_lines.append("\n---\n")

curr_cat = None
for item in enriched_items:
    if item["category_num"] != curr_cat:
        curr_cat = item["category_num"]
        cat_info = category_map[curr_cat]
        cat_anchor = f"category-{cat_info['code'].lower()}-{cat_info['en'].lower().replace(' ', '-').replace('&', 'and')}"
        md_lines.append(f"\n## <a id=\"{cat_anchor}\"></a>{cat_info['code']}. {cat_info['bn']} — {cat_info['en']}\n")
        
    md_lines.append(f"### {item['index']:02d}. `{item['id']}` — {item['desc_bn']} ⏱ `{item['duration_str']}`")
    md_lines.append(f"- **English Description**: {item['desc_en']}")
    md_lines.append(f"- **Local Audio File**: [`{item['filename']}`]({item['rel_path']})")
    md_lines.append(f"- **AI Generator Prompt**:")
    md_lines.append(f"  > `{item['ai_prompt']}`")
    md_lines.append(f"- **Negative Prompt**: `{item['negative_prompt']}`")
    md_lines.append(f"- **Recommended Duration**: `{item['duration_str']}` | **Tags**: `{', '.join(item['tags'])}`")
    md_lines.append("")

with open("AI_SFX_PROMPT_SHEET.md", "w", encoding="utf-8") as f:
    f.write("\n".join(md_lines))

print("Generated AI_SFX_PROMPT_SHEET.md successfully.")
