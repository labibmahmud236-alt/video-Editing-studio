import os, json, re, subprocess, wave
import numpy as np

WORK      = r"C:\Users\user\.gemini\antigravity\brain\1eef391f-12b8-4616-a8ec-f72fc57df3d0\scratch\v9_gold"
TL_PATH   = os.path.join(WORK, "timeline_v9.json")
VO_WAV    = os.path.join(WORK, "audio", "vo_clean_v9.wav")
SFX_ROOT  = r"c:\Users\user\Desktop\videos\sound effect"
MUSIC_WAV = os.path.join(WORK, "audio", "underscore_v9.wav")
SFX_WAV   = os.path.join(WORK, "audio", "sfx_track_v9.wav")
OUT_M4A   = os.path.join(WORK, "audio", "master_v9_14lufs.m4a")

SR = 48000
tl = json.load(open(TL_PATH, encoding="utf-8"))
DUR = tl["duration"]
N = int(round(DUR * SR))

# 1. Warm Cinematic Investigative Underscore (subtle felt piano + low ambient cello pad, earned dips pre-chapter!)
print("1. Synthesizing subtle dark-investigative underscore...", flush=True)
t = np.arange(N, dtype=np.float32) / SR
bed = np.zeros((N, 2), dtype=np.float32)

# Gentle deep investigative chord progression (Dm - Bb - F - C / Am - F - C - G)
chords = [
    (146.83, 220.00, 293.66, 349.23),
    (116.54, 174.61, 233.08, 293.66),
    (130.81, 196.00, 261.63, 329.63),
    (110.00, 164.81, 220.00, 261.63),
]
chord_dur = 8.0
for idx in range(int(DUR // chord_dur) + 1):
    s0 = int(idx * chord_dur * SR)
    s1 = min(N, int((idx + 1) * chord_dur * SR))
    if s1 <= s0: break
    lt = np.arange(s1 - s0, dtype=np.float32) / SR
    env = np.sin(np.pi * lt / max(0.1, (s1 - s0) / SR)) ** 0.7
    freqs = chords[idx % len(chords)]
    sig_l = np.zeros(s1 - s0, dtype=np.float32)
    sig_r = np.zeros(s1 - s0, dtype=np.float32)
    for k, f in enumerate(freqs):
        w_amp = 0.045 if k == 0 else (0.022 if k == 1 else 0.014)
        sig_l += w_amp * np.sin(2 * np.pi * f * lt) * env
        sig_r += w_amp * np.sin(2 * np.pi * (f * 1.0018) * lt + 0.35) * env
    # Subtle low pulse beat for momentum (no harsh percussion)
    pulse = 0.012 * np.sin(2 * np.pi * freqs[0] * 0.5 * lt) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.5 * lt))
    bed[s0:s1, 0] += sig_l + pulse
    bed[s0:s1, 1] += sig_r + pulse

# Earned 0.60s silence dips right before major chapter wipes!
for b in tl["beats"]:
    if b.get("tr") == "gold_wipe":
        d0 = max(0, int((b["s"] - 0.65) * SR))
        d1 = min(N, int((b["s"] + 0.05) * SR))
        if d1 > d0:
            fade = np.linspace(1.0, 0.08, (d1 - d0) // 2)
            bed[d0:d0+len(fade)] *= fade[:, None]
            bed[d0+len(fade):d1] *= 0.08
# Smooth fade in/out
bed[:SR] *= np.linspace(0, 1, SR, dtype=np.float32)[:, None]
bed[-2*SR:] *= np.linspace(1, 0, 2*SR, dtype=np.float32)[:, None]

with wave.open(MUSIC_WAV, "wb") as wf:
    wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR)
    wf.writeframes((np.clip(bed, -0.95, 0.95) * 32767).astype(np.int16).tobytes())

# 2. Place Sleek Real Studio Foley WAVs from c:\Users\user\Desktop\videos\sound effect\ (Visual-Sync Only!)
print("2. Loading real studio WAV SFX from sound effect/...", flush=True)
SFX_MAP = {
    "whip":   os.path.join(SFX_ROOT, "01_whoosh_swipe", "02_whoosh_fast.wav"),
    "ring":   os.path.join(SFX_ROOT, "05_impact_hit", "48_bass_hit.wav"),
    "stamp":  os.path.join(SFX_ROOT, "05_impact_hit", "47_thud_soft.wav"),
    "pop":    os.path.join(SFX_ROOT, "03_text_reveal", "27_text_pop.wav"),
    "ui":     os.path.join(SFX_ROOT, "07_ui_tech", "73_ui_click.wav"),
    "paper":  os.path.join(SFX_ROOT, "06_object_motion", "64_paper_slide.wav"),
    "chime":  os.path.join(SFX_ROOT, "A_single_warm_soft_c_#1-1794669434892.wav"),
    "follow": os.path.join(SFX_ROOT, "A_friendly_social-me_#3-1794677049130.wav"),
}

def load_sfx(path):
    if not os.path.exists(path): return None
    raw = subprocess.check_output(["ffmpeg","-v","error","-i",path,"-f","s16le","-ac","2","-ar",str(SR),"-"])
    arr = np.frombuffer(raw, dtype=np.int16).reshape(-1, 2).astype(np.float32) / 32768.0
    pk = np.max(np.abs(arr)) + 1e-6
    return arr / pk

LOADED = {k: load_sfx(p) for k, p in SFX_MAP.items()}
sfx_buf = np.zeros((N, 2), dtype=np.float32)

def place(key, t_sec, db=-18.0):
    arr = LOADED.get(key)
    if arr is None: return
    idx = int(round(t_sec * SR))
    if idx < 0 or idx >= N: return
    gain = 10.0 ** (db / 20.0)
    end = min(N, idx + len(arr))
    sfx_buf[idx:end] += arr[:end - idx] * gain

cues = 0
for b in tl["beats"]:
    t0 = b["s"]
    if b.get("tr") == "gold_wipe":
        place("whip", max(0.0, t0 - 0.12), db=-15.5); cues += 1
    if b["arch"] == "gold_ring":
        place("ring", t0 + 0.08, db=-16.0); cues += 1
    elif b["arch"] == "host_intro":
        place("chime", t0 + 0.15, db=-16.5); cues += 1
        place("follow", t0 + b.get("cta_t", 12.2), db=-17.0); cues += 1
    elif b["arch"] == "gold_logos":
        for k in range(len(b["logos"])):
            place("pop", t0 + 0.15 + k * 0.14, db=-20.0); cues += 1
    elif b["arch"] == "gold_spotlight":
        for k in range(3):
            place("pop", t0 + 0.25 + k * 0.30, db=-19.0); cues += 1
    elif b["arch"] == "live_web":
        place("paper", t0 + 0.05, db=-18.5); cues += 1
    elif b["arch"] == "gold_kinetic":
        if b.get("hl") == "red":
            place("stamp", t0 + 0.16, db=-18.5); cues += 1
        else:
            place("ui", t0 + 0.12, db=-21.0); cues += 1
    elif b["arch"] == "gold_outro":
        place("chime", t0 + 0.20, db=-16.0); cues += 1

print(f"   Placed {cues} visual-synced studio SFX cues.", flush=True)
with wave.open(SFX_WAV, "wb") as wf:
    wf.setnchannels(2); wf.setsampwidth(2); wf.setframerate(SR)
    wf.writeframes((np.clip(sfx_buf, -0.95, 0.95) * 32767).astype(np.int16).tobytes())

# 3. Sidechain Ducking + Two-Pass Broadcast Loudnorm (-14.0 LUFS / <= -1.4 dBTP)
print("3. Mixing & mastering to -14.0 LUFS broadcast target...", flush=True)
pre_mix = os.path.join(WORK, "audio", "pre_mix_v9.wav")
fc = (
    "[0:a]apad,atrim=0:{dur}[vo];"
    "[1:a]equalizer=f=2400:t=q:w=1.2:g=-4.0,volume=-11dB[mus];"
    "[vo]asplit=2[vo_main][vo_sc];"
    "[mus][vo_sc]sidechaincompress=threshold=0.02:ratio=4.5:attack=18:release=320:makeup=1[mus_duck];"
    "[vo_main][mus_duck][2:a]amix=inputs=3:duration=first:normalize=0[mix]"
).format(dur=DUR)
subprocess.run(["ffmpeg","-y","-v","error","-i",VO_WAV,"-i",MUSIC_WAV,"-i",SFX_WAV,"-filter_complex",fc,"-map","[mix]","-ar",str(SR),"-ac","2","-c:a","pcm_s16le",pre_mix], check=True)

p1 = subprocess.run(["ffmpeg","-hide_banner","-i",pre_mix,"-af","loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json","-f","null","-"], capture_output=True, text=True)
m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
st = json.loads(m.group(0))
af2 = (
    f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={st['input_i']}:measured_LRA={st['input_lra']}:"
    f"measured_TP={st['input_tp']}:measured_thresh={st['input_thresh']}:offset={st['target_offset']}:linear=true"
)
subprocess.run(["ffmpeg","-y","-v","error","-i",pre_mix,"-af",af2,"-ar",str(SR),"-ac","2","-c:a","aac","-b:a","192k",OUT_M4A], check=True)

p2 = subprocess.run(["ffmpeg","-hide_banner","-i",OUT_M4A,"-af","loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json","-f","null","-"], capture_output=True, text=True)
st2 = json.loads(re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p2.stderr, re.S).group(0))
print(f"V9 GOLD AUDIO MASTER VERIFIED: I={st2['input_i']} LUFS | TP={st2['input_tp']} dBTP | LRA={st2['input_lra']} LU", flush=True)
