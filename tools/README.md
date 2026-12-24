# Studio Tools

Local binaries, models, and starter workspaces for this AI video editing studio.

## Contents
- **whisper.cpp/** — Prebuilt `whisper.cpp` Windows x64 binaries (`Release/whisper-cli.exe`) and the `models/ggml-base.bin` transcription model. Added to user `PATH` and exposed to HyperFrames via `HYPERFRAMES_WHISPER_PATH`.
- **remotion/** — Ready-to-render Remotion TypeScript workspace (`remotion`, `@remotion/cli`, `@remotion/bundler`, `@remotion/renderer`) with Chrome Headless Shell installed.
- **hyperframes/** — Starter HyperFrames HTML composition project (uses the global `hyperframes` CLI and cached Chrome Headless Shell).

## Global CLI Tools (on `PATH`)
- `ffmpeg` / `ffprobe` / `ffplay` (`Gyan.FFmpeg`)
- `yt-dlp` (`yt-dlp.yt-dlp`, configured with `--js-runtimes node` in `%APPDATA%\yt-dlp\config.txt`)
- `hyperframes` (`npm install -g hyperframes`)
- `whisper-cli` (`tools\whisper.cpp\Release`)
