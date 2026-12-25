# Labib Video Editing Studio — AI Motion Graphics & Documentary Engine

An AI-agent-driven video editing studio built around the **Labib Video Studio** production standard with **two selectable house styles** — **Style 1: V9 Gold Kinetic** and **Style 2: Editorial Decoded** (paper-collage documentary). On every new voiceover the agent first shows sample previews of both styles and the user picks one before the full render. Clone this repository to produce high-retention Bengali & English documentary/explainer videos with custom motion graphics, real live website captures, Lipighor typography, word-timed voice sync, and studio sound design — or evolve the skill with new visual styles over time.

---

## One-Prompt AI Agent Setup (Zero Manual Hassle)

You do **not** need to configure tools or explain this project manually to your AI agent.

1. Open **[`AI agent setup prompt.txt`](./AI%20agent%20setup%20prompt.txt)** in this repository.
2. Copy the **entire text** inside that file.
3. Paste it directly into **any AI agent**:
   - **Local PC Agents** *(Antigravity, Claude Code, Cursor, Codex CLI, Windsurf)* → Full autonomous install & 1080p30 rendering on your machine.
   - **Cloud Virtual Computer Agents** *(Muse AI, Manus AI, Linux containers, Codespaces)* → Full autonomous setup inside the VM with Linux/CPU-safe Chromium & Whisper defaults.
   - **Server-Sandboxed or Chat-Only AI** *(web/mobile ChatGPT, Claude, Gemini)* → Automatically detects it has no laptop control, never fakes installs, and switches to **V9 Gold Kinetic Creative Director Mode** (chapter plan, word-locked `timeline_v9.json`, B-roll queries, live web URLs, thumbnail prompt & ready-to-run scripts).

---

## Repository Structure

| Folder / File | Purpose |
|---|---|
| **`.agents/skills/labib-video-studio/`** | Flagship production skill (`SKILL.md` v9.6) defining the two-style selection ritual, reference-exact pacing/asset-grammar laws, bitrate-floor quality export, the complete Gold Kinetic workflow, zero-drift word-timed sync, untouched raw voice policy, and visual rules. |
| **`.agents/skills/`** | Supporting studio skills (`hyperframes*`, `remotion-*`, `watch`, `reverse-any-video`, `style-sampling`, `media-use`, `figma`, `slideshow`) + `skills-lock.json`. |
| **`Editing Style/`** | `STUDIO_STYLE_GUIDE.md`, `V9_Gold_Kinetic_Blueprint/` (Style 1 engine) and `Editorial_Decoded_Style/` (Style 2 guide + animation cookbook). |
| **`Brand Kit/`** | Verified Lipighor & Bangla Free Fonts (`Brand Kit/Fonts/`), Poppins fonts, portrait & thumbnail style references. |
| **`sound effect/`** | Categorized studio WAV sound effects (`01_whoosh_swipe` through `11_story_outro`). |
| **`References/`** | Style reference clips (`GOLD_STYLE_REF_F92180E3.mp4`, `Facebook.mp4`, etc.) and `style-samples/` (Style 1 vs Style 2 preview frames shown to the user for picking). |
| **`Approved Videos/`** | Signed-off benchmark outputs. |
| **`Raw/`** | Place your raw voiceovers (`.wav` / `.mp3`) and source footage here (ignored by Git except `README.md`). |
| **`Exports/`** | Draft and final rendered `.mp4` outputs & thumbnails (ignored by Git except `README.md`). |
| **`tools/`** | Starter `remotion/` and `hyperframes/` workspaces (plus setup notes in `tools/README.md`). |

---

## Quick Start (How Anyone Can Use This Studio)

### 1. Prerequisites
Install the following system tools on Windows, macOS, or Linux:
- **Node.js** (v20+ recommended)
- **Python** (3.11+) with `opencv-python`, `numpy`, and `faster-whisper` (`pip install opencv-python numpy faster-whisper`)
- **FFmpeg & FFprobe** (on system `PATH`)
- **yt-dlp** (optional, for downloading reference clips)

### 2. Clone & Install Dependencies
```bash
git clone https://github.com/labibmahmud236-alt/video-Editing-studio.git
cd video-Editing-studio

# Install Remotion workspace dependencies (includes Chrome Headless Shell)
cd tools/remotion && npm install && cd ../..

# Install HyperFrames dependencies (if using HyperFrames projects)
cd tools/hyperframes && npm install && cd ../..
```

*(Optional)* If you use `whisper.cpp` or local `faster-whisper` model weights, place them in `tools/whisper.cpp/` or `tools/fw_models/` (both are gitignored).

### 3. Create a Video with an AI Agent
1. Open this folder in **Antigravity** (or any agent supporting `.agents/skills/`).
2. Drop your raw voiceover `.wav` into `Raw/`.
3. Replace `Brand Kit/labib_mahmud_portrait.jpg` and `Brand Kit/labib_thumbnail_style_ref.jpg` with your own portrait/brand assets if desired.
4. Prompt your agent:
   > *"Create a full 1080p video from `Raw/my-voiceover.wav` following `.agents/skills/labib-video-studio/SKILL.md`."*
5. The agent will automatically read the skill, run word-timed `faster-whisper` + `silencedetect` alignment, render Chromium CDP sprites (`v9_sprites.mjs`), composite 1080p30 video (`v9_render.py`), and mix untouched raw voice with `sound effect/` WAVs (`v9_audio.py`).

---

## How to Update & Evolve the Style (Adding New YouTube Styles)

This studio is designed so you can easily upgrade or branch the editing style whenever you discover a new YouTube visual/motion-graphics style you like:

1. **Add Your New Reference:**
   Drop the new style reference clip into `References/` (keep files under 100 MB if committing to GitHub, or keep larger clips local).
2. **Analyze & Update the Skill with Your Agent:**
   Ask your agent:
   > *"Analyze `References/new-style.mp4` using the `watch` / `style-sampling` skill. Update `Editing Style/STUDIO_STYLE_GUIDE.md`, create a new blueprint in `Editing Style/`, and update `.agents/skills/labib-video-studio/SKILL.md` to adopt this style."*
3. **Test & Approve:**
   Render a test video into `Exports/`. Once you are happy with the result, save the approved master in `Approved Videos/`.
4. **Push Your Updated Skill to GitHub:**
   ```bash
   git add .agents/skills/ "Editing Style/" "Brand Kit/" README.md
   git commit -m "Update studio skill and editing style"
   git push origin main
   ```

---

## Core Production Rules (Built Into `labib-video-studio`)
- **100% Untouched Raw Voice Fidelity:** Never applies denoising (`afftdn`), compression, EQ, or `loudnorm` to the user's raw voiceover.
- **Word-Timed Voice-to-Frame Lock:** Every visual beat is verified against `faster-whisper` word timestamps so captions/scenes never drift early or late.
- **Zero-Repeat Media & Unique Graphics:** Every video uses fresh, watermark-free 1080p B-roll, real live webpage captures (`capture_live_webs_v2.mjs`), and unique per-video motion graphics.
- **Authentic Bengali Typography:** Base64-embedded Lipighor fonts paired with `Poppins` for English terms.
