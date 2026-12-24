"""
=============================================================================
AI Generated Sound Effects - Master Procedural Synthesis Engine
Generates 100 studio-grade, broadcast-ready Sound Effects (WAV 44.1kHz / 24-bit)
Across 11 Categories matching exact timing, acoustic timbre & motion profiles.
=============================================================================
"""

import os
import math
import json
import numpy as np
import scipy.signal as signal
import soundfile as sf

SAMPLE_RATE = 44100

# ---------------------------------------------------------------------------
# Core DSP & Synthesis Primitives
# ---------------------------------------------------------------------------

def ensure_stereo(audio):
    """Ensure audio has shape (N, 2)."""
    if audio.ndim == 1:
        return np.column_stack([audio, audio])
    elif audio.ndim == 2:
        if audio.shape[1] == 1:
            return np.column_stack([audio[:, 0], audio[:, 0]])
        elif audio.shape[0] == 2 and audio.shape[1] != 2:
            return audio.T
    return audio

def pan_audio(mono, pan):
    """
    Pan mono audio (-1.0 = 100% Left, 0.0 = Center, +1.0 = 100% Right).
    Uses constant-power panning law.
    """
    pan = np.clip(pan, -1.0, 1.0)
    theta = (pan + 1.0) * (np.pi / 4.0)
    left_gain = np.cos(theta)
    right_gain = np.sin(theta)
    left = mono * left_gain
    right = mono * right_gain
    return np.column_stack([left, right])

def normalize_audio(audio, target_peak=0.92):
    """Peak-normalize audio safely with soft-knee limiter."""
    peak = np.max(np.abs(audio))
    if peak > 1e-6:
        scaled = audio * (target_peak / peak)
    else:
        scaled = audio
    return np.tanh(scaled * 1.05) / 1.05

def white_noise(n_samples):
    """Generate normalized zero-mean Gaussian white noise."""
    return np.random.normal(0, 0.33, n_samples)

def pink_noise(n_samples):
    """Generate 1/f pink noise using Voss-McCartney approximation filter."""
    wn = white_noise(n_samples)
    b = [0.049922035, -0.095993537, 0.050612699, -0.004408786]
    a = [1.0, -2.494956002, 2.017265875, -0.522189400]
    pink = signal.lfilter(b, a, wn)
    return pink / (np.max(np.abs(pink)) + 1e-6)

def brown_noise(n_samples):
    """Generate 1/f^2 Brownian / Red noise without DC offset."""
    wn = white_noise(n_samples)
    brown = np.cumsum(wn)
    brown = brown - np.mean(brown)
    # High-pass filter at 15Hz to kill extreme subsonic drift
    nyq = 0.5 * SAMPLE_RATE
    b, a = signal.butter(1, 15.0 / nyq, btype='high')
    brown = signal.lfilter(b, a, brown)
    return brown / (np.max(np.abs(brown)) + 1e-6)

def lowpass(data, cutoff, sr=SAMPLE_RATE, order=3):
    nyq = 0.5 * sr
    norm_cutoff = max(0.001, min(0.999, cutoff / nyq))
    b, a = signal.butter(order, norm_cutoff, btype='low')
    if data.ndim == 1:
        return signal.lfilter(b, a, data)
    return np.column_stack([signal.lfilter(b, a, data[:, 0]), signal.lfilter(b, a, data[:, 1])])

def highpass(data, cutoff, sr=SAMPLE_RATE, order=3):
    nyq = 0.5 * sr
    norm_cutoff = max(0.001, min(0.999, cutoff / nyq))
    b, a = signal.butter(order, norm_cutoff, btype='high')
    if data.ndim == 1:
        return signal.lfilter(b, a, data)
    return np.column_stack([signal.lfilter(b, a, data[:, 0]), signal.lfilter(b, a, data[:, 1])])

def bandpass(data, low, high, sr=SAMPLE_RATE, order=2):
    nyq = 0.5 * sr
    low_norm = max(0.001, min(0.998, low / nyq))
    high_norm = max(low_norm + 0.001, min(0.999, high / nyq))
    b, a = signal.butter(order, [low_norm, high_norm], btype='band')
    if data.ndim == 1:
        return signal.lfilter(b, a, data)
    return np.column_stack([signal.lfilter(b, a, data[:, 0]), signal.lfilter(b, a, data[:, 1])])

def dynamic_bandpass_sweep(noise, f_start, f_peak, f_end, duration, bandwidth_ratio=0.35):
    """
    Time-varying bandpass sweep for whooshes and swishes.
    Interpolates filter states across blocks for pop-free sweeps.
    """
    n_samples = len(noise)
    chunk_size = 512
    n_chunks = math.ceil(n_samples / chunk_size)
    t_chunks = np.linspace(0, 1, n_chunks)
    center_freqs = (1 - t_chunks)**2 * f_start + 2 * (1 - t_chunks) * t_chunks * f_peak + t_chunks**2 * f_end
    
    output = np.zeros(n_samples)
    zi = None
    nyq = 0.5 * SAMPLE_RATE
    for i in range(n_chunks):
        c_start = i * chunk_size
        c_end = min(n_samples, c_start + chunk_size)
        cf = center_freqs[i]
        bw = cf * bandwidth_ratio
        low = max(40, cf - bw / 2)
        high = min(SAMPLE_RATE * 0.48, cf + bw / 2)
        b, a = signal.butter(2, [low / nyq, high / nyq], btype='band')
        chunk = noise[c_start:c_end]
        if zi is None:
            out_chunk, zi = signal.lfilter(b, a, chunk, zi=signal.lfilter_zi(b, a) * chunk[0])
        else:
            out_chunk, zi = signal.lfilter(b, a, chunk, zi=zi)
        output[c_start:c_end] = out_chunk
        
    return output

def studio_reverb(audio, decay=0.6, wet=0.25):
    """
    Ultra-clean, high-performance convolution reverb.
    Generates lush decorrelated stereo room impulse response.
    """
    stereo = ensure_stereo(audio)
    L_in, R_in = stereo[:, 0], stereo[:, 1]
    
    # Impulse response length (0.4s to 1.2s depending on decay)
    ir_len = int(SAMPLE_RATE * (0.35 + 0.9 * decay))
    t_ir = np.linspace(0, ir_len / SAMPLE_RATE, ir_len, endpoint=False)
    
    # Exponential damping envelope
    env_ir = np.exp(- (5.5 / max(0.1, decay)) * t_ir)
    
    # Decorrelated white noise for left & right
    ir_L = white_noise(ir_len) * env_ir
    ir_R = white_noise(ir_len) * env_ir
    
    # Add early reflection spikes
    for delay_ms, gain in [(18, 0.45), (32, 0.35), (55, 0.28), (84, 0.22)]:
        samp = int((delay_ms / 1000.0) * SAMPLE_RATE)
        if samp < ir_len:
            ir_L[samp] += gain
            ir_R[min(ir_len-1, samp + 12)] += gain * 0.9
            
    # Warm room damping filter
    nyq = 0.5 * SAMPLE_RATE
    b, a = signal.butter(2, min(0.95, 4500.0 / nyq), btype='low')
    ir_L = signal.lfilter(b, a, ir_L)
    ir_R = signal.lfilter(b, a, ir_R)
    
    # Normalize IR energy
    ir_L /= (np.max(np.abs(ir_L)) + 1e-6)
    ir_R /= (np.max(np.abs(ir_R)) + 1e-6)
    
    # Fast FFT convolution
    wet_L = signal.fftconvolve(L_in, ir_L, mode='full')[:len(L_in)]
    wet_R = signal.fftconvolve(R_in, ir_R, mode='full')[:len(R_in)]
    
    out_L = (1.0 - wet) * L_in + wet * wet_L
    out_R = (1.0 - wet) * R_in + wet * wet_R
    return np.column_stack([out_L, out_R])

def make_chime(notes, duration, note_dur=0.4, decay_rate=6.0, harmonic_richness=0.3):
    """Synthesizes rich metallic / glassy chimes with multiple resonant overtones."""
    n_total = int(SAMPLE_RATE * duration)
    output = np.zeros(n_total)
    
    for idx, (f0, start_time) in enumerate(notes):
        start_samp = int(start_time * SAMPLE_RATE)
        seg_dur = min(duration - start_time, note_dur * 2.5)
        if seg_dur <= 0:
            continue
        seg_samps = int(SAMPLE_RATE * seg_dur)
        t = np.linspace(0, seg_dur, seg_samps, endpoint=False)
        
        # Fundamental + inharmonic overtones (1.0, 2.76, 5.40, 8.93)
        h1 = np.sin(2 * np.pi * f0 * t) * np.exp(-decay_rate * t)
        h2 = np.sin(2 * np.pi * f0 * 2.76 * t) * np.exp(-decay_rate * 1.5 * t) * 0.4
        h3 = np.sin(2 * np.pi * f0 * 5.40 * t) * np.exp(-decay_rate * 2.5 * t) * 0.15
        h4 = np.sin(2 * np.pi * f0 * 8.93 * t) * np.exp(-decay_rate * 4.0 * t) * 0.05
        
        note_sig = h1 + (h2 + h3 + h4) * harmonic_richness
        end_samp = min(n_total, start_samp + seg_samps)
        output[start_samp:end_samp] += note_sig[:end_samp - start_samp]
        
    stereo = ensure_stereo(output)
    return studio_reverb(stereo, decay=0.7, wet=0.3)

# ---------------------------------------------------------------------------
# The 100 Sound Effects Generators (Group A to Group K)
# ---------------------------------------------------------------------------

generators = {}

def register(sfx_id, duration, category_num, category_name, desc_en, desc_bn):
    def decorator(fn):
        generators[sfx_id] = {
            "id": sfx_id,
            "duration": duration,
            "cat_num": category_num,
            "cat_name": category_name,
            "desc_en": desc_en,
            "desc_bn": desc_bn,
            "fn": fn
        }
        return fn
    return decorator

# ===========================================================================
# A. Whoosh ও Swipe (01–12)
# ===========================================================================

@register("whoosh_soft", 0.6, 1, "01_whoosh_swipe",
          "Soft smooth airy whoosh, quick pass-by, subtle, premium UI motion", "সফট স্মুথ এয়ারি হুশ, প্রিমিয়াম UI মোশন")
def gen_whoosh_soft(d=0.6):
    n = int(SAMPLE_RATE * d)
    pn = pink_noise(n)
    sweep = dynamic_bandpass_sweep(pn, 250, 1500, 200, d, bandwidth_ratio=0.45)
    env = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    pan = np.linspace(-0.4, 0.4, n)
    return pan_audio(sweep * env, pan)

@register("whoosh_fast", 0.4, 1, "01_whoosh_swipe",
          "Fast sharp whoosh swipe, short and crisp, clean air movement", "দ্রুত শার্প হুশ সোয়াইপ, শর্ট ও ক্রিস্প")
def gen_whoosh_fast(d=0.4):
    n = int(SAMPLE_RATE * d)
    noise = pink_noise(n) * 0.6 + white_noise(n) * 0.4
    sweep = dynamic_bandpass_sweep(noise, 600, 3600, 500, d, bandwidth_ratio=0.35)
    env = np.sin(np.pi * np.linspace(0, 1, n)) ** 3
    pan = np.linspace(-0.8, 0.8, n)
    return pan_audio(sweep * env, pan)

@register("whoosh_deep", 1.2, 1, "01_whoosh_swipe",
          "Deep cinematic whoosh with low-end body, medium length, smooth tail", "ডিপ সিনেমাটিক হুশ, লো-এন্ড বডি সহ")
def gen_whoosh_deep(d=1.2):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f_sub = 55 + 80 * np.sin(np.pi * t / d) ** 2
    sub = np.sin(2 * np.pi * np.cumsum(f_sub) / SAMPLE_RATE) * 0.7
    bn = brown_noise(n) * 0.7 + pink_noise(n) * 0.3
    swp = dynamic_bandpass_sweep(bn, 100, 650, 80, d, bandwidth_ratio=0.5)
    env = np.sin(np.pi * (t / d) ** 0.8) ** 2
    combo = (sub * 0.6 + swp * 0.6) * env
    return studio_reverb(ensure_stereo(combo), decay=0.5, wet=0.25)

@register("whoosh_reverse", 0.8, 1, "01_whoosh_swipe",
          "Reverse whoosh that builds quickly and ends softly", "রিভার্স হুশ, দ্রুত বিল্ড হয়ে সফট এন্ডিং")
def gen_whoosh_reverse(d=0.8):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, 1, n)
    noise = pink_noise(n)
    sweep = dynamic_bandpass_sweep(noise, 150, 1200, 4500, d, bandwidth_ratio=0.4)
    env_rise = (np.exp(3.5 * t) - 1) / (np.exp(3.5) - 1)
    env_drop = np.clip((1 - t) * 12, 0, 1)
    env = env_rise * env_drop
    pan = np.linspace(-0.5, 0.5, n)
    return pan_audio(sweep * env, pan)

@register("whoosh_tiny", 0.3, 1, "01_whoosh_swipe",
          "Very light delicate air swish, tiny and quick", "খুবই হালকা ডেলিকেট এয়ার সুইচ, ছোট ও দ্রুত")
def gen_whoosh_tiny(d=0.3):
    n = int(SAMPLE_RATE * d)
    pn = pink_noise(n)
    swp = dynamic_bandpass_sweep(pn, 1800, 4200, 1600, d, bandwidth_ratio=0.3)
    env = np.sin(np.pi * np.linspace(0, 1, n)) ** 2
    return ensure_stereo(swp * env * 0.6)

@register("slide_in", 0.6, 1, "01_whoosh_swipe",
          "Smooth UI panel sliding in with a soft settling end", "স্মুথ UI প্যানেল স্লাইড ইন ও সফট সেটলিং")
def gen_slide_in(d=0.6):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    swp = dynamic_bandpass_sweep(pink_noise(n), 300, 1200, 400, d * 0.85, 0.4)
    env_slide = np.zeros(n)
    n_slide = int(n * 0.85)
    env_slide[:n_slide] = np.sin(np.pi * np.linspace(0, 1, n_slide)) ** 1.5
    t_settle = t - 0.45
    thump = np.where(t_settle >= 0, np.sin(2 * np.pi * 95 * t_settle) * np.exp(-35 * t_settle), 0)
    sig = swp * env_slide * 0.7 + thump * 0.4
    pan = np.linspace(-0.7, 0.0, n)
    return pan_audio(sig, pan)

@register("slide_out", 0.6, 1, "01_whoosh_swipe",
          "Smooth UI panel sliding out, fading airy tail", "স্মুথ UI প্যানেল স্লাইড আউট, ফেডিং টেল")
def gen_slide_out(d=0.6):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    swp = dynamic_bandpass_sweep(pink_noise(n), 450, 1400, 250, d, 0.45)
    env = (1 - t / d) ** 1.2 * np.sin(np.pi * np.clip(t / 0.15, 0, 1))
    pan = np.linspace(0.0, 0.8, n)
    return pan_audio(swp * env, pan)

@register("zoom_in", 0.8, 1, "01_whoosh_swipe",
          "Whoosh that zooms toward the listener, rising pitch, soft landing", "শ্রোতার দিকে জুম ইন হুশ, রাইজিং পিচ")
def gen_zoom_in(d=0.8):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f_curve = 160 * (1 + 3.5 * (t / d)**2)
    tone = np.sin(2 * np.pi * np.cumsum(f_curve) / SAMPLE_RATE) * 0.3
    swp = dynamic_bandpass_sweep(pink_noise(n), 200, 800, 2400, d, 0.4)
    env = np.sin(np.pi * (t / d)**0.7) ** 1.8
    sig = (swp * 0.7 + tone * 0.4) * env
    return studio_reverb(ensure_stereo(sig), decay=0.4, wet=0.2)

@register("zoom_out", 0.8, 1, "01_whoosh_swipe",
          "Whoosh that pulls away, falling pitch, smooth", "দূরে সরে যাওয়া জুম আউট হুশ, ফলিং পিচ")
def gen_zoom_out(d=0.8):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f_curve = 900 * (1 - 0.75 * (t / d)**0.8)
    tone = np.sin(2 * np.pi * np.cumsum(f_curve) / SAMPLE_RATE) * 0.3
    swp = dynamic_bandpass_sweep(pink_noise(n), 2200, 800, 180, d, 0.45)
    env = (1 - t / d) ** 1.5 * np.sin(np.pi * np.clip(t / 0.1, 0, 1))
    sig = (swp * 0.7 + tone * 0.35) * env
    return studio_reverb(ensure_stereo(sig), decay=0.5, wet=0.25)

@register("spin_whoosh", 0.7, 1, "01_whoosh_swipe",
          "Fast spinning rotation whoosh with a light airy swirl", "ফাস্ট স্পিনিং রোটেশন হুশ, এয়ারি ঘূর্ণন")
def gen_spin_whoosh(d=0.7):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    swp = dynamic_bandpass_sweep(pink_noise(n), 350, 1800, 400, d, 0.35)
    env = np.sin(np.pi * t / d) ** 2
    pan = np.sin(2 * np.pi * 3.0 * t) * 0.85
    return pan_audio(swp * env, pan)

@register("double_whoosh", 0.9, 1, "01_whoosh_swipe",
          "Two quick whooshes in a row, left then right, crisp", "পরপর দুটি দ্রুত হুশ, বাম থেকে ডান")
def gen_double_whoosh(d=0.9):
    n = int(SAMPLE_RATE * d)
    out = np.zeros((n, 2))
    d1 = 0.38
    n1 = int(SAMPLE_RATE * d1)
    swp1 = dynamic_bandpass_sweep(pink_noise(n1), 400, 2200, 500, d1, 0.4) * (np.sin(np.pi * np.linspace(0, 1, n1))**2)
    out[:n1] += pan_audio(swp1, -0.7)
    s2 = int(0.36 * SAMPLE_RATE)
    swp2 = dynamic_bandpass_sweep(pink_noise(n1), 500, 2800, 600, d1, 0.38) * (np.sin(np.pi * np.linspace(0, 1, n1))**2)
    out[s2:s2+n1] += pan_audio(swp2, 0.75)
    return out

@register("whoosh_sparkle", 1.0, 1, "01_whoosh_swipe",
          "Soft whoosh ending with a tiny glittering sparkle tail", "সফট হুশের পর ছোট গ্লিটারিং স্পার্কল টেল")
def gen_whoosh_sparkle(d=1.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    n_w = int(SAMPLE_RATE * 0.55)
    swp = dynamic_bandpass_sweep(pink_noise(n_w), 300, 1600, 450, 0.55, 0.4) * (np.sin(np.pi * np.linspace(0, 1, n_w))**2)
    whoosh_sig = np.zeros(n)
    whoosh_sig[:n_w] = swp
    sparkle = np.zeros(n)
    for freq, off in [(2800, 0.42), (3600, 0.48), (4400, 0.54), (5200, 0.60), (3200, 0.67), (4100, 0.74)]:
        st = int(off * SAMPLE_RATE)
        dur = 0.25
        ns = int(dur * SAMPLE_RATE)
        ts = np.linspace(0, dur, ns, endpoint=False)
        sig_s = np.sin(2 * np.pi * freq * ts) * np.exp(-18 * ts) * 0.2
        sparkle[st:st+ns] += sig_s
    combo = ensure_stereo(whoosh_sig * 0.7) + ensure_stereo(sparkle * 0.6)
    return studio_reverb(combo, decay=0.6, wet=0.28)

# ===========================================================================
# B. Transition (13–22)
# ===========================================================================

@register("trans_glitch", 0.6, 2, "02_transition",
          "Short digital glitch transition, subtle data stutter, modern", "শর্ট ডিজিটাল গ্লিচ ট্রানজিশন, মডার্ন ডাটা স্টাটার")
def gen_trans_glitch(d=0.6):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    bursts = np.zeros(n)
    freqs = [880, 440, 1760, 620, 2300, 310]
    for i, f in enumerate(freqs):
        st = int((0.08 * i) * SAMPLE_RATE)
        dur = 0.05
        ns = int(dur * SAMPLE_RATE)
        tb = np.linspace(0, dur, ns, endpoint=False)
        tone = np.sign(np.sin(2 * np.pi * f * tb)) * 0.3 * (1 - tb/dur)
        tone = np.round(tone * 6) / 6
        bursts[st:st+ns] += tone
    noise = white_noise(n) * 0.2 * np.where((t > 0.15) & (t < 0.45), 1.0, 0.0)
    glitch = bursts + noise
    pan = np.sin(2 * np.pi * 5 * t) * 0.6
    return pan_audio(glitch, pan)

@register("trans_liquid", 0.9, 2, "02_transition",
          "Smooth liquid splash transition, watery whoosh, soft", "স্মুথ লিকুইড স্প্ল্যাশ ট্রানজিশন, ওয়াটারি হুশ")
def gen_trans_liquid(d=0.9):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    drops = np.zeros(n)
    drop_times = [0.1, 0.22, 0.31, 0.42, 0.55]
    drop_pitches = [600, 850, 720, 1100, 950]
    for st, p in zip(drop_times, drop_pitches):
        idx = int(st * SAMPLE_RATE)
        dur = 0.12
        ns = int(dur * SAMPLE_RATE)
        td = np.linspace(0, dur, ns, endpoint=False)
        freq = p + 800 * (td / dur)**0.7
        drop = np.sin(2 * np.pi * np.cumsum(freq) / SAMPLE_RATE) * np.exp(-32 * td) * 0.35
        drops[idx:idx+ns] += drop
    swp = dynamic_bandpass_sweep(pink_noise(n), 400, 1800, 600, d, 0.3) * (np.sin(np.pi * t / d)**2)
    sig = drops * 0.6 + swp * 0.5
    return studio_reverb(ensure_stereo(sig), decay=0.6, wet=0.3)

@register("trans_page_flip", 0.6, 2, "02_transition",
          "Clean paper page flip with a soft air swish", "পরিষ্কার কাগজের পৃষ্ঠা উল্টানোর শব্দ ও এয়ার সুইচ")
def gen_trans_page_flip(d=0.6):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    noise = pink_noise(n) * 0.6 + white_noise(n) * 0.4
    filtered = bandpass(noise, 1200, 5500)
    flutter = np.sin(2 * np.pi * 22 * t)**2 * 0.6 + 0.4
    env = np.sin(np.pi * (t / d)**0.7)**2.5
    paper = filtered * flutter * env
    snap_t = t - 0.42
    snap = np.where(snap_t >= 0, np.sin(2 * np.pi * 2400 * snap_t) * np.exp(-120 * snap_t), 0) * 0.35
    return ensure_stereo(paper * 0.8 + snap * 0.4)

@register("trans_shutter", 0.5, 2, "02_transition",
          "Camera shutter click with a soft whoosh, modern", "ক্যামেরা শাটার ক্লিক ও সফট হুশ")
def gen_trans_shutter(d=0.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    t1 = t - 0.05
    c1 = np.where(t1 >= 0, np.sin(2 * np.pi * 3200 * t1) * np.exp(-80 * t1) + white_noise(n) * np.exp(-150 * np.maximum(0, t1)), 0)
    t2 = t - 0.16
    c2 = np.where(t2 >= 0, np.sin(2 * np.pi * 2600 * t2) * np.exp(-70 * t2) + white_noise(n) * np.exp(-130 * np.maximum(0, t2)), 0)
    swp = dynamic_bandpass_sweep(pink_noise(n), 800, 2400, 600, d, 0.4) * (np.sin(np.pi * (t / d))**2)
    sig = c1 * 0.6 + c2 * 0.7 + swp * 0.3
    return ensure_stereo(sig)

@register("trans_wipe", 0.8, 2, "02_transition",
          "Smooth screen wipe swoosh with a light shimmer", "স্মুথ স্ক্রিন ওয়াইপ ও হালকা শিমার")
def gen_trans_wipe(d=0.8):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    swp = dynamic_bandpass_sweep(pink_noise(n), 350, 2200, 500, d, 0.4)
    env = np.sin(np.pi * t / d)**2
    shimmer = (np.sin(2 * np.pi * 3200 * t) + np.sin(2 * np.pi * 4800 * t) * 0.5) * 0.15 * env
    pan = np.linspace(-0.85, 0.85, n)
    return pan_audio(swp * env * 0.7 + shimmer, pan)

@register("trans_blur", 1.2, 2, "02_transition",
          "Soft blurry airy swell transition that fades out quietly", "সফট ব্লারি এয়ারি সোয়েল ট্রানজিশন")
def gen_trans_blur(d=1.2):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    pad = (np.sin(2 * np.pi * 174.61 * t) + np.sin(2 * np.pi * 220.0 * t) * 0.8 + np.sin(2 * np.pi * 261.63 * t) * 0.6) * 0.2
    bn = lowpass(brown_noise(n), 450) * 0.4
    env = np.sin(np.pi * (t / d)**0.75)**2
    sig = (pad + bn) * env
    return studio_reverb(ensure_stereo(sig), decay=0.7, wet=0.35)

@register("trans_dissolve", 1.2, 2, "02_transition",
          "Gentle shimmering dissolve, glassy soft texture", "কোমল শিমারিং ডিজলভ, গ্লাসি সফট টেক্সচার")
def gen_trans_dissolve(d=1.2):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    glass = (np.sin(2 * np.pi * 1567.98 * t) * 0.3 + 
             np.sin(2 * np.pi * 2093.00 * t) * 0.25 + 
             np.sin(2 * np.pi * 3135.96 * t) * 0.15)
    env = np.sin(np.pi * (t / d))**1.8 * np.exp(-1.5 * t)
    pn = lowpass(pink_noise(n), 3000) * 0.2 * env
    sig = (glass * env + pn)
    return studio_reverb(ensure_stereo(sig), decay=0.8, wet=0.45)

@register("trans_bass_drop", 1.5, 2, "02_transition",
          "Smooth whoosh into a deep soft bass drop, cinematic", "স্মুথ হুশ থেকে ডিপ সফট ব্যাস ড্রপ")
def gen_trans_bass_drop(d=1.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    n_pre = int(SAMPLE_RATE * 0.45)
    w_pre = dynamic_bandpass_sweep(pink_noise(n_pre), 200, 1100, 300, 0.45, 0.4) * (np.sin(np.pi * np.linspace(0, 1, n_pre))**2)
    sig_w = np.zeros(n)
    sig_w[:n_pre] = w_pre
    t_bass = t - 0.38
    f_drop = 95 * np.exp(-2.2 * np.maximum(0, t_bass)) + 28
    phase = 2 * np.pi * np.cumsum(f_drop) / SAMPLE_RATE
    bass = np.where(t_bass >= 0, np.sin(phase) + 0.25 * np.sin(2 * phase), 0) * np.exp(-1.8 * np.maximum(0, t_bass))
    combo = sig_w * 0.4 + bass * 0.85
    return ensure_stereo(combo)

@register("trans_ink", 1.0, 2, "02_transition",
          "Ink spreading across paper, soft liquid whoosh", "কালি ছড়িয়ে পড়ার সফট লিকুইড হুশ")
def gen_trans_ink(d=1.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    noise = lowpass(pink_noise(n), 1600)
    env = np.sin(np.pi * (t / d)**0.8)**2
    bubbles = np.zeros(n)
    for tb, f in [(0.15, 480), (0.32, 620), (0.50, 540)]:
        t_b = t - tb
        b = np.where(t_b >= 0, np.sin(2 * np.pi * f * t_b) * np.exp(-40 * t_b), 0) * 0.25
        bubbles += b
    sig = noise * env * 0.6 + bubbles * 0.4
    return studio_reverb(ensure_stereo(sig), decay=0.5, wet=0.25)

@register("trans_scene_change", 1.2, 2, "02_transition",
          "Elegant scene change swoosh with a short warm tone at the end", "এলিগ্যান্ট সিন চেঞ্জ সুইশ ও ওয়ার্ম টোন")
def gen_trans_scene_change(d=1.2):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    swp = dynamic_bandpass_sweep(pink_noise(n), 250, 1400, 350, 0.7, 0.4)
    swp_full = np.pad(swp, (0, n - len(swp))) * np.sin(np.pi * np.clip(t / 0.7, 0, 1))**2
    t_ch = t - 0.5
    chord = np.where(t_ch >= 0,
                     (np.sin(2*np.pi*261.63*t_ch) + 
                      np.sin(2*np.pi*329.63*t_ch)*0.8 + 
                      np.sin(2*np.pi*392.00*t_ch)*0.7 + 
                      np.sin(2*np.pi*493.88*t_ch)*0.5) * np.exp(-3.5 * t_ch) * 0.25,
                     0)
    sig = swp_full * 0.5 + chord * 0.6
    return studio_reverb(ensure_stereo(sig), decay=0.6, wet=0.3)

# ===========================================================================
# C. UI ক্লিক ও পপ (23–36)
# ===========================================================================

@register("click_soft", 0.15, 3, "03_ui_click_pop",
          "Soft clean UI click, rounded, premium", "সফট ক্লিন UI ক্লিক, রাউন্ডেড, প্রিমিয়াম")
def gen_click_soft(d=0.15):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f = 280 + 570 * np.exp(-90 * t)
    sine = np.sin(2 * np.pi * np.cumsum(f) / SAMPLE_RATE) * np.exp(-45 * t)
    body = lowpass(white_noise(n), 2500) * np.exp(-120 * t) * 0.3
    return ensure_stereo((sine * 0.8 + body * 0.2) * 0.9)

@register("click_mech", 0.15, 3, "03_ui_click_pop",
          "Crisp mechanical button click, tight and satisfying", "ক্রিস্প মেকানিক্যাল বাটন ক্লিক, স্যাটিসফাইং")
def gen_click_mech(d=0.15):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    snap = (np.sin(2 * np.pi * 3800 * t) + np.sin(2 * np.pi * 5600 * t) * 0.4) * np.exp(-160 * t)
    body = np.sin(2 * np.pi * 1400 * t) * np.exp(-80 * t) * 0.5
    noise = highpass(white_noise(n), 3000) * np.exp(-200 * t) * 0.4
    return ensure_stereo(snap * 0.5 + body * 0.4 + noise * 0.3)

@register("toggle_on", 0.3, 3, "03_ui_click_pop",
          "Smooth switch toggle on, light snap with a bright tone", "টগল অন সুইচ, ব্রাইট টোন")
def gen_toggle_on(d=0.3):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    t1 = t
    tone1 = np.sin(2 * np.pi * 587 * t1) * np.exp(-35 * t1) * 0.4
    t2 = t - 0.06
    tone2 = np.where(t2 >= 0, np.sin(2 * np.pi * 880 * t2) * np.exp(-25 * t2) * 0.6, 0)
    snap = white_noise(n) * np.exp(-250 * t) * 0.3
    return ensure_stereo(tone1 + tone2 + snap)

@register("toggle_off", 0.3, 3, "03_ui_click_pop",
          "Smooth switch toggle off, light snap with a softer tone", "টগল অফ সুইচ, সফট টোন")
def gen_toggle_off(d=0.3):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    tone1 = np.sin(2 * np.pi * 880 * t) * np.exp(-40 * t) * 0.4
    t2 = t - 0.06
    tone2 = np.where(t2 >= 0, np.sin(2 * np.pi * 587 * t2) * np.exp(-25 * t2) * 0.5, 0)
    snap = lowpass(white_noise(n), 2000) * np.exp(-220 * t) * 0.25
    return ensure_stereo(tone1 + tone2 + snap)

@register("button_press", 0.3, 3, "03_ui_click_pop",
          "Satisfying soft button press and release", "স্যাটিসফাইং সফট বাটন প্রেস ও রিলিজ")
def gen_button_press(d=0.3):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    down = np.sin(2 * np.pi * 700 * t) * np.exp(-60 * t) * 0.6
    t_up = t - 0.11
    up = np.where(t_up >= 0, np.sin(2 * np.pi * 920 * t_up) * np.exp(-80 * t_up) * 0.45, 0)
    return ensure_stereo(down + up)

@register("pop_bubble", 0.2, 3, "03_ui_click_pop",
          "Cute bubble pop, round and clean", "কিউট বাবল পপ, রাউন্ড ও ক্লিন")
def gen_pop_bubble(d=0.2):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f = 450 + 1100 * (1 - np.exp(-120 * t))
    sine = np.sin(2 * np.pi * np.cumsum(f) / SAMPLE_RATE) * np.exp(-55 * t)
    return ensure_stereo(sine * 0.9)

@register("pop_soft", 0.2, 3, "03_ui_click_pop",
          "Soft rounded pop, warm and gentle", "সফট রাউন্ডেড পপ, ওয়ার্ম ও জেন্টল")
def gen_pop_soft(d=0.2):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f = 320 + 350 * np.exp(-80 * t)
    sine = np.sin(2 * np.pi * np.cumsum(f) / SAMPLE_RATE) * np.exp(-40 * t)
    return ensure_stereo(lowpass(sine, 1800) * 0.85)

@register("tap", 0.15, 3, "03_ui_click_pop",
          "Light finger tap on glass screen", "কাঁচের স্ক্রিনে হালকা আঙুলের ট্যাপ")
def gen_tap(d=0.15):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    glass_ring = (np.sin(2 * np.pi * 3400 * t) * 0.6 + np.sin(2 * np.pi * 6800 * t) * 0.3) * np.exp(-95 * t)
    skin_thud = np.sin(2 * np.pi * 420 * t) * np.exp(-140 * t) * 0.4
    return ensure_stereo(glass_ring + skin_thud)

@register("tick_notify", 0.1, 3, "03_ui_click_pop",
          "Tiny crisp tick for list items appearing", "লিস্ট আইটেমের টাইনি ক্রিস্প টিক")
def gen_tick_notify(d=0.1):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    tick = np.sin(2 * np.pi * 2400 * t) * np.exp(-150 * t) * 0.8
    return ensure_stereo(tick)

@register("hover_tick", 0.1, 3, "03_ui_click_pop",
          "Very subtle hover tick, airy and minimal", "খুবই সূক্ষ্ম হোভার টিক, মিনিমাল")
def gen_hover_tick(d=0.1):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    ht = bandpass(white_noise(n), 3500, 6500) * np.exp(-220 * t) * 0.5
    return ensure_stereo(ht)

@register("slider_move", 0.5, 3, "03_ui_click_pop",
          "Smooth slider sliding with tiny ticks, quick", "স্লাইডার মুভমেন্টের স্মুথ ও মাইক্রো-টিক শব্দ")
def gen_slider_move(d=0.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    ticks = np.zeros(n)
    for tk in np.linspace(0.05, 0.42, 6):
        t_k = t - tk
        ticks += np.where(t_k >= 0, np.sin(2 * np.pi * 3100 * t_k) * np.exp(-200 * t_k) * 0.4, 0)
    friction = bandpass(pink_noise(n), 800, 2400) * (np.sin(np.pi * t / d)**2) * 0.25
    return ensure_stereo(ticks + friction)

@register("checkbox", 0.3, 3, "03_ui_click_pop",
          "Soft check mark tick with a small bright ping", "চেকমার্ক টিক ও ছোট ব্রাইট পিং")
def gen_checkbox(d=0.3):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    tick = np.sin(2 * np.pi * 1800 * t) * np.exp(-120 * t) * 0.5
    t_ping = t - 0.04
    ping = np.where(t_ping >= 0, np.sin(2 * np.pi * 1760 * t_ping) * np.exp(-28 * t_ping) * 0.6, 0)
    return studio_reverb(ensure_stereo(tick + ping), decay=0.4, wet=0.2)

@register("key_single", 0.15, 3, "03_ui_click_pop",
          "Single soft keyboard key press, clean", "একটি একক সফট কিবোর্ড প্রেস")
def gen_key_single(d=0.15):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    bot = np.sin(2 * np.pi * 680 * t) * np.exp(-85 * t) * 0.6
    clack = bandpass(white_noise(n), 2000, 5000) * np.exp(-160 * t) * 0.4
    return ensure_stereo(bot + clack)

@register("typing_burst", 1.0, 3, "03_ui_click_pop",
          "Quick burst of soft keyboard typing, 6 keystrokes", "দ্রুত কিবোর্ড টাইপিং বার্স্ট, ৬টি স্ট্রোক")
def gen_typing_burst(d=1.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    burst = np.zeros(n)
    key_times = [0.05, 0.18, 0.32, 0.49, 0.63, 0.78]
    pitches = [620, 710, 680, 750, 640, 700]
    for kt, p in zip(key_times, pitches):
        t_k = t - kt
        strike = np.where(t_k >= 0, np.sin(2 * np.pi * p * t_k) * np.exp(-80 * t_k) * 0.5, 0)
        noise = np.where(t_k >= 0, bandpass(white_noise(n), 1800, 4800) * np.exp(-150 * np.maximum(0, t_k)) * 0.35, 0)
        burst += strike + noise
    return ensure_stereo(burst)

# ===========================================================================
# D. টেক্সট ও টাইটেল (37–46)
# ===========================================================================

@register("text_pop", 0.4, 4, "04_text_title",
          "Text popping onto screen, soft pop with a short airy swish", "স্ক্রিনে টেক্সট পপ ও শর্ট এয়ারি সুইচ")
def gen_text_pop(d=0.4):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f = 350 + 600 * np.exp(-70 * t)
    pop = np.sin(2 * np.pi * np.cumsum(f) / SAMPLE_RATE) * np.exp(-45 * t) * 0.7
    swp = dynamic_bandpass_sweep(pink_noise(n), 800, 2200, 700, d, 0.4) * (np.sin(np.pi * t / d)**2) * 0.4
    return ensure_stereo(pop + swp)

@register("typewriter", 2.0, 4, "04_text_title",
          "Typewriter typing a line, clean mechanical keys, ends with a ding", "টাইপরাইটার টাইপিং ও শেষে ড্রিং বেল")
def gen_typewriter(d=2.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    audio = np.zeros(n)
    strikes = [0.1, 0.35, 0.60, 0.85, 1.10]
    for st in strikes:
        t_s = t - st
        hammer = np.where(t_s >= 0, (np.sin(2*np.pi*1450*t_s) + np.sin(2*np.pi*2800*t_s)*0.5) * np.exp(-110*t_s)*0.6, 0)
        paper = np.where(t_s >= 0, bandpass(white_noise(n), 1200, 4000) * np.exp(-140*np.maximum(0, t_s))*0.4, 0)
        audio += hammer + paper
    t_bell = t - 1.45
    bell = np.where(t_bell >= 0, 
                    (np.sin(2*np.pi*1480*t_bell) + np.sin(2*np.pi*4140*t_bell)*0.3) * np.exp(-9*t_bell)*0.7, 
                    0)
    combo = audio + bell
    return studio_reverb(ensure_stereo(combo), decay=0.6, wet=0.25)

@register("title_reveal", 2.0, 4, "04_text_title",
          "Cinematic title reveal, deep soft hit with a shimmering tail", "সিনেমাটিক টাইটেল রিভিল, ডিপ সফট হিট ও শিমারিং টেল")
def gen_title_reveal(d=2.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f_sub = 65 * np.exp(-1.5 * t) + 30
    sub = np.sin(2 * np.pi * np.cumsum(f_sub) / SAMPLE_RATE) * np.exp(-2.5 * t) * 0.8
    shimmer = (np.sin(2*np.pi*659.25*t)*0.3 + np.sin(2*np.pi*987.77*t)*0.2 + np.sin(2*np.pi*1661.22*t)*0.15) * np.exp(-1.8 * t)
    air = dynamic_bandpass_sweep(pink_noise(n), 400, 2400, 800, d, 0.4) * np.sin(np.pi * np.clip(t / 0.8, 0, 1))**2 * 0.35
    combo = ensure_stereo(sub + shimmer + air)
    return studio_reverb(combo, decay=0.8, wet=0.35)

@register("letters_tick", 1.0, 4, "04_text_title",
          "Letters appearing one by one with fast tiny ticks", "একের পর এক অক্ষরের দ্রুত টাইনি টিক")
def gen_letters_tick(d=1.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    ticks = np.zeros(n)
    times = np.linspace(0.08, 0.85, 9)
    for idx, tm in enumerate(times):
        t_m = t - tm
        p = 2200 + idx * 80
        ticks += np.where(t_m >= 0, np.sin(2 * np.pi * p * t_m) * np.exp(-180 * t_m) * 0.4, 0)
    return ensure_stereo(ticks)

@register("subtitle_swish", 0.4, 4, "04_text_title",
          "Subtle swish for a subtitle bar sliding in", "সাবটাইটেল বার স্লাইডের মৃদু সুইচ")
def gen_subtitle_swish(d=0.4):
    n = int(SAMPLE_RATE * d)
    swp = dynamic_bandpass_sweep(pink_noise(n), 350, 1600, 400, d, 0.4) * (np.sin(np.pi * np.linspace(0, 1, n))**2)
    return ensure_stereo(swp * 0.7)

@register("highlight_marker", 0.5, 4, "04_text_title",
          "Highlighter marker swiping over text, soft squeak-free swipe", "হাইলাইটার মার্কার সোয়াইপিং শব্দ")
def gen_highlight_marker(d=0.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    noise = bandpass(pink_noise(n), 1200, 3800) * 0.6
    env = np.sin(np.pi * (t / d))**1.5
    return ensure_stereo(noise * env * 0.7)

@register("underline_draw", 0.4, 4, "04_text_title",
          "Quick line drawing under text, light pen-like swipe", "টেক্সটের নিচে দ্রুত দাগ টানার কলমের মতো সোয়াইপ")
def gen_underline_draw(d=0.4):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    pencil = bandpass(white_noise(n), 2200, 6000) * 0.5
    env = (np.sin(np.pi * t / d)**2)
    return ensure_stereo(pencil * env * 0.65)

@register("text_glitch", 0.5, 4, "04_text_title",
          "Digital text glitch flicker, short, tasteful", "ডিজিটাল টেক্সট গ্লিচ ফ্লিকার")
def gen_text_glitch(d=0.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    flicker = np.zeros(n)
    for st, dur, f in [(0.05, 0.04, 1800), (0.16, 0.05, 950), (0.30, 0.06, 2600)]:
        t_f = t - st
        flicker += np.where((t >= st) & (t < st + dur), np.sign(np.sin(2 * np.pi * f * t_f)) * 0.35, 0)
    noise = white_noise(n) * np.where((t > 0.04) & (t < 0.38), 0.2, 0.0)
    return ensure_stereo(flicker + noise)

@register("word_slam", 0.6, 4, "04_text_title",
          "Bold word slamming in, tight punchy hit with a short tail", "বোল্ড ওয়ার্ড স্ল্যামিং, টাইট পাঞ্চি হিট")
def gen_word_slam(d=0.6):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f = 110 * np.exp(-18 * t) + 40
    punch = np.sin(2 * np.pi * np.cumsum(f) / SAMPLE_RATE) * np.exp(-8 * t) * 0.85
    snap = white_noise(n) * np.exp(-60 * t) * 0.4
    return ensure_stereo(punch + snap)

@register("text_shimmer", 1.0, 4, "04_text_title",
          "Text fade with a delicate glassy shimmer", "ডেলিকেট গ্লাসি শিমার সহ টেক্সট ফেইড")
def gen_text_shimmer(d=1.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    shimmer = (np.sin(2*np.pi*2093*t)*0.3 + np.sin(2*np.pi*3136*t)*0.25 + np.sin(2*np.pi*4186*t)*0.15) * np.exp(-3.0 * t)
    return studio_reverb(ensure_stereo(shimmer), decay=0.7, wet=0.35)

# ===========================================================================
# E. ইমপ্যাক্ট ও হিট (47–56)
# ===========================================================================

@register("thud_soft", 0.4, 5, "05_impact_hit",
          "Soft low thud, warm and rounded, minimal", "সফট লো থাড, ওয়ার্ম ও মিনিমাল")
def gen_thud_soft(d=0.4):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f = 110 * np.exp(-12 * t) + 38
    thud = np.sin(2 * np.pi * np.cumsum(f) / SAMPLE_RATE) * np.exp(-10 * t) * 0.85
    return ensure_stereo(lowpass(thud, 800))

@register("bass_hit", 1.0, 5, "05_impact_hit",
          "Deep clean bass hit, cinematic, short decay", "ডিপ ক্লিন ব্যাস হিট, সিনেমাটিক")
def gen_bass_hit(d=1.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f = 85 * np.exp(-3.5 * t) + 32
    phase = 2 * np.pi * np.cumsum(f) / SAMPLE_RATE
    bass = (np.sin(phase) + 0.2 * np.sin(2 * phase)) * np.exp(-3.0 * t)
    return ensure_stereo(bass * 0.9)

@register("boom_big", 3.0, 5, "05_impact_hit",
          "Big cinematic boom with a long reverb tail", "বিগ সিনেমাটিক বুম, দীর্ঘ রিভার্ব টেল সহ")
def gen_boom_big(d=3.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f_sub = 75 * np.exp(-1.5 * t) + 26
    sub = (np.sin(2 * np.pi * np.cumsum(f_sub) / SAMPLE_RATE) + 0.3 * np.sin(4 * np.pi * np.cumsum(f_sub) / SAMPLE_RATE)) * np.exp(-1.5 * t)
    impact_transient = white_noise(n) * np.exp(-25 * t) * 0.4
    rumble = lowpass(brown_noise(n), 120) * np.exp(-0.8 * t) * 0.5
    combo = sub * 0.7 + impact_transient * 0.3 + rumble * 0.5
    return studio_reverb(ensure_stereo(combo), decay=0.9, wet=0.45)

@register("impact_tail", 2.0, 5, "05_impact_hit",
          "Medium impact with a smooth reverb tail, trailer style but clean", "মিডিয়াম ট্রেইলার ইমপ্যাক্ট ও স্মুথ রিভার্ব টেল")
def gen_impact_tail(d=2.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    punch = np.sin(2 * np.pi * (140 * np.exp(-10 * t) + 45) * t) * np.exp(-4 * t) * 0.7
    snap = white_noise(n) * np.exp(-35 * t) * 0.4
    return studio_reverb(ensure_stereo(punch + snap), decay=0.8, wet=0.4)

@register("punch", 0.3, 5, "05_impact_hit",
          "Tight punchy hit, dry, fast", "টাইট পাঞ্চি হিট, ড্রাই ও ফাস্ট")
def gen_punch(d=0.3):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f = 190 * np.exp(-25 * t) + 45
    hit = np.sin(2 * np.pi * np.cumsum(f) / SAMPLE_RATE) * np.exp(-18 * t) * 0.85
    snap = white_noise(n) * np.exp(-80 * t) * 0.4
    return ensure_stereo(hit + snap)

@register("stamp", 0.3, 5, "05_impact_hit",
          "Rubber stamp thump on paper, satisfying", "কাগজে রাবার স্ট্যাম্পের সন্তোষজনক শব্দ")
def gen_stamp(d=0.3):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    thud = np.sin(2 * np.pi * 95 * t) * np.exp(-25 * t) * 0.7
    paper = bandpass(white_noise(n), 1500, 4200) * np.exp(-90 * t) * 0.45
    return ensure_stereo(thud + paper)

@register("drum_hit", 1.5, 5, "05_impact_hit",
          "Single deep cinematic drum hit with reverb", "একক ডিপ সিনেমাটিক ড্রাম হিট ও রিভার্ব")
def gen_drum_hit(d=1.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f_membrane = 60 * np.exp(-2.2 * t) + 38
    skin = np.sin(2 * np.pi * np.cumsum(f_membrane) / SAMPLE_RATE) * np.exp(-3.5 * t) * 0.75
    beater = white_noise(n) * np.exp(-40 * t) * 0.4
    return studio_reverb(ensure_stereo(skin + beater), decay=0.75, wet=0.35)

@register("whoosh_impact", 1.2, 5, "05_impact_hit",
          "Fast whoosh landing into a solid soft impact", "দ্রুত হুশ ল্যান্ড করে সলিড সফট ইমপ্যাক্ট")
def gen_whoosh_impact(d=1.2):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    n_w = int(SAMPLE_RATE * 0.42)
    swp = dynamic_bandpass_sweep(pink_noise(n_w), 250, 1800, 500, 0.42, 0.4) * (np.sin(np.pi * np.linspace(0, 1, n_w))**2)
    w_sig = np.zeros(n)
    w_sig[:n_w] = swp * 0.6
    t_imp = t - 0.38
    f_imp = 120 * np.exp(-12 * np.maximum(0, t_imp)) + 40
    imp = np.where(t_imp >= 0, np.sin(2 * np.pi * np.cumsum(f_imp) / SAMPLE_RATE) * np.exp(-4.5 * t_imp) * 0.8, 0)
    combo = w_sig + imp
    return studio_reverb(ensure_stereo(combo), decay=0.7, wet=0.3)

@register("glass_tap", 0.5, 5, "05_impact_hit",
          "Elegant glass tap, clean and bright", "এলিগ্যান্ট গ্লাস ট্যাপ, ক্লিন ও ব্রাইট")
def gen_glass_tap(d=0.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f1, f2, f3 = 2640, 5280, 7920
    ring = (np.sin(2*np.pi*f1*t)*0.6 + np.sin(2*np.pi*f2*t)*0.3 + np.sin(2*np.pi*f3*t)*0.1) * np.exp(-18 * t)
    imp = white_noise(n) * np.exp(-150 * t) * 0.25
    return studio_reverb(ensure_stereo(ring + imp), decay=0.5, wet=0.25)

@register("metal_clang_soft", 0.6, 5, "05_impact_hit",
          "Soft metallic clang, short, not harsh", "সফট মেটালিক ক্ল্যাং, শর্ট ও মনোরম")
def gen_metal_clang_soft(d=0.6):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    modes = [680, 1140, 1720, 2410]
    metal = sum(np.sin(2*np.pi*m*t) * np.exp(-15 * (idx+1)**0.5 * t) * (0.5 / (idx+1)) for idx, m in enumerate(modes))
    return studio_reverb(ensure_stereo(metal), decay=0.5, wet=0.25)

# ===========================================================================
# F. অবজেক্ট আসা-যাওয়া (57–66)
# ===========================================================================

@register("obj_pop_in", 0.4, 6, "06_object_motion",
          "Object appearing with a quick soft pop and tiny sparkle", "অবজেক্ট পপ-ইন ও টাইনি স্পার্কল")
def gen_obj_pop_in(d=0.4):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    pop = np.sin(2 * np.pi * (320 + 750 * np.exp(-70 * t)) * t) * np.exp(-40 * t) * 0.7
    t_sp = t - 0.08
    sparkle = np.where(t_sp >= 0, np.sin(2 * np.pi * 3520 * t_sp) * np.exp(-35 * t_sp) * 0.35, 0)
    return studio_reverb(ensure_stereo(pop + sparkle), decay=0.4, wet=0.2)

@register("obj_bounce", 0.7, 6, "06_object_motion",
          "Cute soft bounce landing, two small bounces", "কিউট সফট বাউন্স ল্যান্ডিং, দুটি বাউন্স")
def gen_obj_bounce(d=0.7):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    b1 = np.sin(2 * np.pi * (260 + 400 * np.exp(-80 * t)) * t) * np.exp(-35 * t) * 0.7
    t2 = t - 0.26
    b2 = np.where(t2 >= 0, np.sin(2 * np.pi * (300 + 450 * np.exp(-90 * t2)) * t2) * np.exp(-45 * t2) * 0.45, 0)
    t3 = t - 0.44
    b3 = np.where(t3 >= 0, np.sin(2 * np.pi * (340 + 500 * np.exp(-100 * t3)) * t3) * np.exp(-55 * t3) * 0.25, 0)
    return ensure_stereo(b1 + b2 + b3)

@register("obj_boing", 0.6, 6, "06_object_motion",
          "Gentle elastic boing, playful, not cartoonish", "জেন্টল ইলাস্টিক বোয়িং, প্লেফুল")
def gen_obj_boing(d=0.6):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    vibrato = np.sin(2 * np.pi * 18 * t) * 35 * np.exp(-4 * t)
    f = 240 + 200 * (1 - np.exp(-8 * t)) + vibrato
    boing = np.sin(2 * np.pi * np.cumsum(f) / SAMPLE_RATE) * np.exp(-5.5 * t) * 0.8
    return ensure_stereo(boing)

@register("obj_scale_up", 0.5, 6, "06_object_motion",
          "Quick scale-up pop with a bright chime tail", "দ্রুত স্কেল-আপ পপ ও ব্রাইট চাইম টেল")
def gen_obj_scale_up(d=0.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f_up = 250 * (1 + 2.5 * (t / d)**1.5)
    pop = np.sin(2 * np.pi * np.cumsum(f_up) / SAMPLE_RATE) * np.sin(np.pi * np.clip(t / 0.18, 0, 1)) * np.exp(-6 * t) * 0.6
    t_ch = t - 0.15
    chime = np.where(t_ch >= 0, np.sin(2 * np.pi * 1760 * t_ch) * np.exp(-12 * t_ch) * 0.5, 0)
    return studio_reverb(ensure_stereo(pop + chime), decay=0.5, wet=0.25)

@register("card_drop", 0.4, 6, "06_object_motion",
          "Card dropping onto a table, soft and clean", "টেবিলে কার্ড ফেলার সফট ও পরিষ্কার শব্দ")
def gen_card_drop(d=0.4):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    slap = bandpass(white_noise(n), 1200, 4500) * np.exp(-85 * t) * 0.5
    thud = np.sin(2 * np.pi * 180 * t) * np.exp(-60 * t) * 0.5
    t2 = t - 0.08
    slap2 = np.where(t2 >= 0, bandpass(white_noise(n), 1500, 5000) * np.exp(-120 * np.maximum(0, t2)) * 0.25, 0)
    return ensure_stereo(slap + thud + slap2)

@register("card_flip", 0.4, 6, "06_object_motion",
          "Card flip with a crisp paper swish", "কার্ড উল্টানোর ক্রিস্প পেপার সুইচ")
def gen_card_flip(d=0.4):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    swish = bandpass(pink_noise(n), 1400, 5000) * (np.sin(np.pi * t / d)**2.5) * 0.6
    snap = white_noise(n) * np.exp(-110 * np.maximum(0, t - 0.18)) * np.where(t >= 0.18, 1, 0) * 0.35
    return ensure_stereo(swish + snap)

@register("items_stack", 1.0, 6, "06_object_motion",
          "Several small items stacking quickly, light taps", "একাধিক ছোট আইটেম দ্রুত স্ট্যাকিংয়ের মৃদু ট্যাপ")
def gen_items_stack(d=1.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    audio = np.zeros(n)
    times = [0.08, 0.28, 0.50, 0.72]
    pitches = [1400, 1650, 1850, 2100]
    for tm, p in zip(times, pitches):
        t_m = t - tm
        tap = np.where(t_m >= 0, (np.sin(2*np.pi*p*t_m) + np.sin(2*np.pi*p*1.8*t_m)*0.4) * np.exp(-75*t_m)*0.4, 0)
        audio += tap
    return ensure_stereo(audio)

@register("paper_slide", 0.6, 6, "06_object_motion",
          "Paper sliding across a desk, smooth", "ডেস্কে কাগজ স্লাইড করার স্মুথ শব্দ")
def gen_paper_slide(d=0.6):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    friction = bandpass(white_noise(n), 1600, 5500) * 0.5
    env = np.sin(np.pi * t / d)**1.6
    return ensure_stereo(friction * env * 0.7)

@register("coin_drop", 1.0, 6, "06_object_motion",
          "Single coin dropping and spinning briefly, clean", "একটি কয়েন ড্রপ ও হালকা স্পিন")
def gen_coin_drop(d=1.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    m1, m2 = 3200, 6400
    imp = (np.sin(2*np.pi*m1*t) + np.sin(2*np.pi*m2*t)*0.5) * np.exp(-18 * t) * 0.6
    chatter = np.zeros(n)
    for off in [0.08, 0.15, 0.21, 0.26, 0.30, 0.33, 0.35, 0.37]:
        t_c = t - off
        chatter += np.where(t_c >= 0, np.sin(2*np.pi*(3400 + np.random.uniform(-100, 100))*t_c) * np.exp(-80*t_c)*0.2, 0)
    combo = imp + chatter
    return studio_reverb(ensure_stereo(combo), decay=0.6, wet=0.25)

@register("object_vanish", 0.6, 6, "06_object_motion",
          "Object disappearing, soft reverse pop with fading sparkle", "অবজেক্ট অদৃশ্য হওয়ার সফট রিভার্স পপ ও স্পার্কল")
def gen_object_vanish(d=0.6):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f = 850 * np.exp(-6 * t) + 180
    pop = np.sin(2 * np.pi * np.cumsum(f) / SAMPLE_RATE) * np.exp(-12 * t) * 0.6
    chime = (np.sin(2*np.pi*2800*t)*0.3 + np.sin(2*np.pi*4200*t)*0.2) * (1 - t/d)**2 * 0.5
    return studio_reverb(ensure_stereo(pop + chime), decay=0.6, wet=0.3)

# ===========================================================================
# G. সাকসেস ও নোটিফিকেশন (67–74)
# ===========================================================================

@register("success_chime", 1.0, 7, "07_success_notify",
          "Bright elegant success chime, two soft notes rising", "ব্রাইট এলিগ্যান্ট সাকসেস চাইম, দুটি রাইজিং নোট")
def gen_success_chime(d=1.0):
    notes = [(784.0, 0.05), (1046.5, 0.22)]
    return make_chime(notes, d, note_dur=0.6, decay_rate=4.5)

@register("ding", 1.0, 7, "07_success_notify",
          "Single clean glassy ding, premium", "একক ক্লিন গ্লাসি ডিং, প্রিমিয়াম")
def gen_ding(d=1.0):
    notes = [(1318.5, 0.04)]
    return make_chime(notes, d, note_dur=0.8, decay_rate=3.8)

@register("level_complete", 1.5, 7, "07_success_notify",
          "Short uplifting completion jingle, 4 gentle notes, no music bed", "উত্থানমূলক ৪টি কোমল নোটের কমপ্লিশন জিঙ্গেল")
def gen_level_complete(d=1.5):
    notes = [(523.25, 0.06), (659.25, 0.22), (784.00, 0.38), (1046.50, 0.54)]
    return make_chime(notes, d, note_dur=0.7, decay_rate=4.0)

@register("error_soft", 0.5, 7, "07_success_notify",
          "Soft gentle error buzz, not annoying, low", "কোমল সফট এরর বাজ, শ্রুতিমধুর")
def gen_error_soft(d=0.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    tone1 = np.sin(2 * np.pi * 155.56 * t) * np.sin(np.pi * np.clip(t / 0.16, 0, 1))**2 * np.where(t < 0.22, 1, 0)
    t2 = t - 0.20
    tone2 = np.where(t2 >= 0, np.sin(2 * np.pi * 130.81 * t2) * np.sin(np.pi * np.clip(t2 / 0.22, 0, 1))**2, 0)
    sig = lowpass((tone1 + tone2) * 0.7, 900)
    return ensure_stereo(sig)

@register("warning", 0.6, 7, "07_success_notify",
          "Subtle warning tone, two short soft beeps", "মৃদু সতর্কবার্তা টোন, দুটি শর্ট সফট বিপ")
def gen_warning(d=0.6):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f = 698.46
    b1 = np.where((t >= 0.05) & (t < 0.17), np.sin(2*np.pi*f*(t - 0.05)) * np.sin(np.pi * (t - 0.05)/0.12)**2 * 0.6, 0)
    b2 = np.where((t >= 0.25) & (t < 0.37), np.sin(2*np.pi*f*(t - 0.25)) * np.sin(np.pi * (t - 0.25)/0.12)**2 * 0.6, 0)
    return ensure_stereo(b1 + b2)

@register("notify_bell", 1.0, 7, "07_success_notify",
          "Smooth notification bell, modern phone style", "স্মুথ নোটিফিকেশন বেল, স্মার্টফোন স্টাইল")
def gen_notify_bell(d=1.0):
    notes = [(880.0, 0.04), (1108.7, 0.16)]
    return make_chime(notes, d, note_dur=0.7, decay_rate=4.2)

@register("message_in", 0.7, 7, "07_success_notify",
          "Message received pop with a small chime", "মেসেজ রিসিভড পপ ও হালকা চাইম")
def gen_message_in(d=0.7):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    pop = np.sin(2 * np.pi * (450 + 600 * np.exp(-80 * t)) * t) * np.exp(-40 * t) * 0.6
    t_ch = t - 0.06
    chime = np.where(t_ch >= 0, np.sin(2 * np.pi * 1318.5 * t_ch) * np.exp(-12 * t_ch) * 0.5, 0)
    return studio_reverb(ensure_stereo(pop + chime), decay=0.5, wet=0.25)

@register("checkmark_done", 0.6, 7, "07_success_notify",
          "Task done checkmark, tick with a tiny rising sparkle", "টাস্ক ডান চেকমার্ক টিক ও রাইজিং স্পার্কল")
def gen_checkmark_done(d=0.6):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    tick = np.sin(2 * np.pi * 1900 * t) * np.exp(-110 * t) * 0.5
    t_sp1 = t - 0.05
    sp1 = np.where(t_sp1 >= 0, np.sin(2 * np.pi * 1480 * t_sp1) * np.exp(-18 * t_sp1) * 0.4, 0)
    t_sp2 = t - 0.15
    sp2 = np.where(t_sp2 >= 0, np.sin(2 * np.pi * 2217 * t_sp2) * np.exp(-16 * t_sp2) * 0.45, 0)
    return studio_reverb(ensure_stereo(tick + sp1 + sp2), decay=0.5, wet=0.25)

# ===========================================================================
# H. রাইজার ও টেনশন (75–82)
# ===========================================================================

@register("riser_short", 2.0, 8, "08_riser_tension",
          "Short smooth riser building tension, clean", "শর্ট স্মুথ রাইজার, টানটান উত্তেজনা সৃষ্টি")
def gen_riser_short(d=2.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f_curve = 110 * (8.0 ** (t / d))
    saw = signal.sawtooth(2 * np.pi * np.cumsum(f_curve) / SAMPLE_RATE) * 0.25
    sine = np.sin(2 * np.pi * np.cumsum(f_curve) / SAMPLE_RATE) * 0.4
    noise = white_noise(n) * (t / d)**2 * 0.35
    filtered_noise = highpass(noise, 1500)
    env = (t / d)**1.5
    sig = (saw + sine + filtered_noise) * env
    return ensure_stereo(sig * 0.8)

@register("riser_long", 5.0, 8, "08_riser_tension",
          "Long cinematic riser, rising pitch, ends abruptly for a drop", "দীর্ঘ সিনেমাটিক রাইজার, ড্রপের জন্য হঠাৎ শেষ")
def gen_riser_long(d=5.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f_curve = 65 * (27.0 ** (t / d))
    phase = 2 * np.pi * np.cumsum(f_curve) / SAMPLE_RATE
    tone = (np.sin(phase) + 0.3 * np.sin(2*phase) + 0.15 * signal.sawtooth(phase)) * 0.4
    noise = pink_noise(n) * (t / d)**2.2 * 0.4
    gate = np.where(t < 4.92, (t / d)**1.8, 0.0)
    sig = (tone + noise) * gate
    return studio_reverb(ensure_stereo(sig), decay=0.4, wet=0.15)

@register("riser_tension", 4.0, 8, "08_riser_tension",
          "Subtle tension swell, low and mysterious, no melody", "রহস্যময় সূক্ষ্ম টেনশন সোয়েল, নো মেলোডি")
def gen_riser_tension(d=4.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    drone_L = np.sin(2 * np.pi * 70 * t) + 0.4 * np.sin(2 * np.pi * 140 * t)
    drone_R = np.sin(2 * np.pi * 73 * t) + 0.4 * np.sin(2 * np.pi * 146 * t)
    env = np.sin(np.pi * (t / d))**1.4
    noise = lowpass(brown_noise(n), 350) * 0.3 * env
    out_L = (drone_L * env * 0.6 + noise)
    out_R = (drone_R * env * 0.6 + noise)
    return studio_reverb(np.column_stack([out_L, out_R]), decay=0.7, wet=0.3)

@register("reverse_cymbal", 2.0, 8, "08_riser_tension",
          "Soft reverse cymbal swell into silence", "সফট রিভার্স সিম্বল সোয়েল")
def gen_reverse_cymbal(d=2.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    noise = highpass(white_noise(n), 3500)
    env = (np.exp(3.5 * t / d) - 1) / (np.exp(3.5) - 1)
    gate = np.where(t < 1.95, env, 0.0)
    return ensure_stereo(noise * gate * 0.65)

@register("heartbeat", 3.0, 8, "08_riser_tension",
          "Slow soft heartbeat thumps, 4 beats, deep", "ধীর ও নরম হার্টবিট, ৪টি ডিপ স্পন্দন")
def gen_heartbeat(d=3.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    beats = np.zeros(n)
    heart_times = [(0.25, 65, 0.7), (0.43, 52, 0.5), (1.55, 65, 0.7), (1.73, 52, 0.5)]
    for ht, f, amp in heart_times:
        t_h = t - ht
        beat = np.where(t_h >= 0, np.sin(2 * np.pi * f * t_h) * np.exp(-18 * t_h) * amp, 0)
        beats += beat
    return ensure_stereo(lowpass(beats, 350))

@register("drone_swell", 4.0, 8, "08_riser_tension",
          "Low ambient drone swelling slowly, then fading", "লো অ্যাম্বিয়েন্ট ড্রোন সোয়েল ও ফেড")
def gen_drone_swell(d=4.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    drone = (np.sin(2*np.pi*55*t) + 0.6*np.sin(2*np.pi*110*t) + 0.3*np.sin(2*np.pi*165*t)) * 0.4
    env = np.sin(np.pi * (t / d))**2
    return studio_reverb(ensure_stereo(drone * env), decay=0.8, wet=0.4)

@register("clock_tick", 3.0, 8, "08_riser_tension",
          "Clean clock ticking, 6 ticks, steady", "পরিষ্কার ঘড়ির টিক টিক শব্দ, ৬টি নিয়মিত টিক")
def gen_clock_tick(d=3.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    audio = np.zeros(n)
    tick_times = [0.25, 0.75, 1.25, 1.75, 2.25, 2.75]
    for idx, tm in enumerate(tick_times):
        t_m = t - tm
        p = 1850 if idx % 2 == 0 else 1450
        tick = np.where(t_m >= 0, np.sin(2*np.pi*p*t_m) * np.exp(-120*t_m) * 0.5, 0)
        mech = np.where(t_m >= 0, bandpass(white_noise(n), 2000, 5000) * np.exp(-160*np.maximum(0, t_m)) * 0.25, 0)
        audio += tick + mech
    return ensure_stereo(audio)

@register("drum_roll", 2.0, 8, "08_riser_tension",
          "Short soft snare drum roll building up", "শর্ট সফট ড্রাম রোল বিল্ড-আপ")
def gen_drum_roll(d=2.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    roll = np.zeros(n)
    n_hits = 32
    hit_times = np.linspace(0.1, 1.85, n_hits)
    for idx, ht in enumerate(hit_times):
        t_h = t - ht
        gain = (idx / n_hits)**1.6 * 0.5 + 0.1
        snare = np.where(t_h >= 0, (np.sin(2*np.pi*210*t_h)*0.3 + bandpass(white_noise(n), 1500, 6000)*0.7) * np.exp(-90*np.maximum(0, t_h)) * gain, 0)
        roll += snare
    t_end = t - 1.88
    accent = np.where(t_end >= 0, (np.sin(2*np.pi*95*t_end) + white_noise(n)*0.6) * np.exp(-12*np.maximum(0, t_end)) * 0.7, 0)
    combo = roll + accent
    return studio_reverb(ensure_stereo(combo), decay=0.6, wet=0.25)

# ===========================================================================
# I. ডেটা ও চার্ট (83–90)
# ===========================================================================

@register("counter_tick", 1.5, 9, "09_data_chart",
          "Fast number counter ticking upward, tiny clicks", "দ্রুত নাম্বার কাউন্টার টিকিং, ক্ষুদ্র ক্লিক")
def gen_counter_tick(d=1.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    ticks = np.zeros(n)
    times = np.linspace(0.08, 1.35, 14)
    for idx, tm in enumerate(times):
        t_m = t - tm
        p = 2000 + idx * 60
        ticks += np.where(t_m >= 0, np.sin(2 * np.pi * p * t_m) * np.exp(-160 * t_m) * 0.4, 0)
    return ensure_stereo(ticks)

@register("number_roll", 1.5, 9, "09_data_chart",
          "Slot-style number roll slowing to a stop, clean", "নাম্বার রোলার স্লো হয়ে থেমে যাওয়া")
def gen_number_roll(d=1.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    intervals = [0.05, 0.11, 0.18, 0.26, 0.36, 0.48, 0.63, 0.81, 1.03, 1.28]
    clicks = np.zeros(n)
    for tm in intervals:
        t_m = t - tm
        clicks += np.where(t_m >= 0, np.sin(2 * np.pi * 1750 * t_m) * np.exp(-130 * t_m) * 0.45, 0)
    t_stop = t - 1.28
    stop = np.where(t_stop >= 0, np.sin(2 * np.pi * 950 * t_stop) * np.exp(-70 * t_stop) * 0.6, 0)
    return ensure_stereo(clicks + stop)

@register("bar_grow", 0.8, 9, "09_data_chart",
          "Chart bar growing upward with a smooth rising tone", "চার্ট বার উপরে ওঠার স্মুথ রাইজিং টোন")
def gen_bar_grow(d=0.8):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f = 220 + 440 * (t / d)**1.2
    sine = np.sin(2 * np.pi * np.cumsum(f) / SAMPLE_RATE) * 0.4
    env = np.sin(np.pi * (t / d))**1.5
    swp = dynamic_bandpass_sweep(pink_noise(n), 300, 1600, 800, d, 0.4) * env * 0.3
    return studio_reverb(ensure_stereo(sine * env + swp), decay=0.4, wet=0.2)

@register("line_draw", 1.0, 9, "09_data_chart",
          "Thin line drawing across screen, light airy sweep", "স্ক্রিনে লাইন আঁকার হালকা এয়ারি সুইপ")
def gen_line_draw(d=1.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    swp = dynamic_bandpass_sweep(pink_noise(n), 400, 2200, 800, d, 0.35)
    env = np.sin(np.pi * t / d)**2
    pan = np.linspace(-0.8, 0.8, n)
    return pan_audio(swp * env * 0.6, pan)

@register("progress_fill", 1.5, 9, "09_data_chart",
          "Progress bar filling with a smooth rising sweep and small end ping", "প্রগ্রেস বার ফিলিং সুইপ ও শেষে ছোট পিং")
def gen_progress_fill(d=1.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    n_sw = int(SAMPLE_RATE * 1.15)
    t_sw = t[:n_sw]
    f = 180 + 520 * (t_sw / 1.15)**1.5
    sweep = np.zeros(n)
    sweep[:n_sw] = np.sin(2 * np.pi * np.cumsum(f) / SAMPLE_RATE) * np.sin(np.pi * (t_sw / 1.15)) * 0.45
    t_ping = t - 1.18
    ping = np.where(t_ping >= 0, np.sin(2 * np.pi * 1046.5 * t_ping) * np.exp(-12 * t_ping) * 0.6, 0)
    combo = ensure_stereo(sweep + ping)
    return studio_reverb(combo, decay=0.5, wet=0.25)

@register("radar_ping", 1.5, 9, "09_data_chart",
          "Clean radar ping, soft sonar pulse", "ক্লিন রাডার পিং, সফট সোনার পালস")
def gen_radar_ping(d=1.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    sonar = np.sin(2 * np.pi * 1250 * t) * np.exp(-3.5 * t) * 0.7
    sub = np.sin(2 * np.pi * 60 * t) * np.exp(-5.0 * t) * 0.3
    return studio_reverb(ensure_stereo(sonar + sub), decay=0.85, wet=0.45)

@register("scan_sweep", 1.2, 9, "09_data_chart",
          "Futuristic scanning sweep, light and airy", "ফিউচারিস্টিক স্ক্যানিং সুইপ, সাই-ফাই HUD")
def gen_scan_sweep(d=1.2):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f_mod = 1200 + 600 * np.sin(2 * np.pi * 3.5 * t)
    scan = np.sin(2 * np.pi * np.cumsum(f_mod) / SAMPLE_RATE) * 0.35
    swp = dynamic_bandpass_sweep(pink_noise(n), 800, 3200, 900, d, 0.3) * 0.4
    env = np.sin(np.pi * t / d)**2
    pan = np.sin(2 * np.pi * 2.0 * t) * 0.75
    return pan_audio((scan + swp) * env, pan)

@register("loading_pulse", 1.5, 9, "09_data_chart",
          "Soft loading pulses, three gentle beats", "সফট লোডিং পালস, তিনটি জেন্টল বিট")
def gen_loading_pulse(d=1.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    pulses = np.zeros(n)
    times = [0.15, 0.60, 1.05]
    for tm in times:
        t_m = t - tm
        pulse = np.where((t >= tm) & (t < tm + 0.35),
                         np.sin(2*np.pi*440*t_m) * np.sin(np.pi*(t_m/0.35))**2 * 0.5,
                         0)
        pulses += pulse
    return studio_reverb(ensure_stereo(pulses), decay=0.5, wet=0.25)

# ===========================================================================
# J. জাদু, আইডিয়া ও টেক (91–96)
# ===========================================================================

@register("magic_sparkle", 1.5, 10, "10_magic_idea_tech",
          "Magical sparkle shimmer, glittering chimes, soft and brief", "ম্যাজিকাল স্পার্কল শিমার, গ্লিটারিং চাইমস")
def gen_magic_sparkle(d=1.5):
    notes = [
        (1318.5, 0.05), (1567.9, 0.14), (1975.5, 0.23), 
        (2637.0, 0.32), (3135.9, 0.42), (3951.0, 0.53), (5274.0, 0.65)
    ]
    return make_chime(notes, d, note_dur=0.4, decay_rate=6.0, harmonic_richness=0.4)

@register("idea_bulb", 1.0, 10, "10_magic_idea_tech",
          "Light bulb turning on, soft electric buzz with a bright ping", "লাইট বাল্ব অন, সফট ইলেকট্রিক বাজ ও ব্রাইট পিং")
def gen_idea_bulb(d=1.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    buzz = (np.sin(2*np.pi*120*t) + 0.5*np.sin(2*np.pi*240*t)) * np.where(t < 0.12, np.sin(np.pi*t/0.12)**2, 0) * 0.4
    t_p = t - 0.10
    ping = np.where(t_p >= 0, (np.sin(2*np.pi*1396.9*t_p) + 0.4*np.sin(2*np.pi*3850*t_p)) * np.exp(-7*t_p)*0.7, 0)
    combo = ensure_stereo(buzz + ping)
    return studio_reverb(combo, decay=0.6, wet=0.28)

@register("thought_bubble", 0.6, 10, "10_magic_idea_tech",
          "Thought bubble appearing, gentle bubbly pop with soft shimmer", "থট বাবল পপ ও সফট শিমার")
def gen_thought_bubble(d=0.6):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    bubs = np.zeros(n)
    times = [0.04, 0.18, 0.32]
    pitches = [420, 580, 780]
    for tm, p in zip(times, pitches):
        t_m = t - tm
        b = np.where(t_m >= 0, np.sin(2*np.pi*(p + 500*np.exp(-60*t_m))*t_m) * np.exp(-35*t_m)*0.45, 0)
        bubs += b
    t_sh = t - 0.32
    shimmer = np.where(t_sh >= 0, np.sin(2*np.pi*2400*t_sh) * np.exp(-15*t_sh)*0.3, 0)
    return studio_reverb(ensure_stereo(bubs + shimmer), decay=0.5, wet=0.25)

@register("thought_whoosh", 1.5, 10, "10_magic_idea_tech",
          "Dreamy airy swirl of thoughts, soft and floating", "স্বপ্নের মতো ঘূর্ণায়মান চিন্তার এয়ারি সুইশ")
def gen_thought_whoosh(d=1.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    swp = dynamic_bandpass_sweep(pink_noise(n), 350, 1500, 450, d, 0.35)
    env = np.sin(np.pi * t / d)**2
    pad = (np.sin(2*np.pi*220*t) + 0.7*np.sin(2*np.pi*277.18*t) + 0.5*np.sin(2*np.pi*329.63*t)) * 0.25 * env
    sig = swp * env * 0.5 + pad
    return studio_reverb(ensure_stereo(sig), decay=0.85, wet=0.45)

@register("tech_hum", 3.0, 10, "10_magic_idea_tech",
          "Subtle futuristic tech hum, low, fading in and out", "ফিউচারিস্টিক সাই-ফাই টেক হাম")
def gen_tech_hum(d=3.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    lfo = 1.0 + 0.25 * np.sin(2 * np.pi * 1.5 * t)
    hum = (np.sin(2*np.pi*60*t) + 0.5*np.sin(2*np.pi*120*t) + 0.2*np.sin(2*np.pi*180*t)) * lfo * 0.4
    env = np.sin(np.pi * t / d)**1.5
    return studio_reverb(ensure_stereo(hum * env), decay=0.7, wet=0.3)

@register("glow_pulse", 1.2, 10, "10_magic_idea_tech",
          "Soft glowing energy pulse, warm and smooth", "সফট গ্লোয়িং এনার্জি পালস, ওয়ার্ম ও স্মুথ")
def gen_glow_pulse(d=1.2):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    f = 130 + 40 * np.sin(np.pi * t / d)
    glow = np.sin(2 * np.pi * np.cumsum(f) / SAMPLE_RATE) * 0.6
    env = np.sin(np.pi * t / d)**2
    return studio_reverb(ensure_stereo(glow * env), decay=0.6, wet=0.35)

# ===========================================================================
# K. স্টোরি ও আউট্রো (97–100)
# ===========================================================================

@register("door_open", 1.5, 11, "11_story_outro",
          "Soft wooden door opening with a gentle creak, short", "কাঠের দরজা খোলার মৃদু শব্দ ও ক্রিক")
def gen_door_open(d=1.5):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    latch = np.where(t >= 0.08, np.sin(2*np.pi*2800*(t-0.08))*np.exp(-140*(t-0.08))*0.4, 0)
    creak_t = t - 0.15
    f_creak = 380 + 120 * np.sin(2 * np.pi * 28 * creak_t)
    creak_env = np.sin(np.pi * np.clip(creak_t / 0.8, 0, 1))**2
    creak = np.where((t >= 0.15) & (t < 0.95),
                     np.sin(2 * np.pi * np.cumsum(f_creak) / SAMPLE_RATE) * creak_env * 0.35,
                     0)
    air = lowpass(pink_noise(n), 600) * np.sin(np.pi * t / d)**2 * 0.2
    return studio_reverb(ensure_stereo(latch + creak + air), decay=0.5, wet=0.25)

@register("footsteps", 3.0, 11, "11_story_outro",
          "Calm footsteps walking on a hard floor, 6 steps", "মেঝেতে শান্ত পায়ের শব্দ, ৬টি স্টেপ")
def gen_footsteps(d=3.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    steps = np.zeros(n)
    step_times = [0.2, 0.68, 1.16, 1.64, 2.12, 2.60]
    for idx, st in enumerate(step_times):
        t_s = t - st
        heel = np.where(t_s >= 0, np.sin(2 * np.pi * 140 * t_s) * np.exp(-45 * t_s) * 0.5, 0)
        sole = np.where(t_s >= 0, bandpass(white_noise(n), 1200, 3800) * np.exp(-90 * np.maximum(0, t_s)) * 0.3, 0)
        steps += heel + sole
    return studio_reverb(ensure_stereo(steps), decay=0.55, wet=0.25)

@register("outro_chime", 2.0, 11, "11_story_outro",
          "Warm gentle ending chime, soft and final", "উষ্ণ ও কোমল সমাপ্তি চাইম, ফাইনাল টোন")
def gen_outro_chime(d=2.0):
    notes = [(261.63, 0.05), (392.00, 0.12), (587.33, 0.20), (659.25, 0.28), (987.77, 0.38)]
    return make_chime(notes, d, note_dur=1.4, decay_rate=2.8, harmonic_richness=0.35)

@register("logo_sting", 2.0, 11, "11_story_outro",
          "Premium short logo sting, whoosh, soft hit and shimmering ping", "প্রিমিয়াম শর্ট লোগো স্টিং, হুশ, সফট হিট ও শিমারিং পিং")
def gen_logo_sting(d=2.0):
    n = int(SAMPLE_RATE * d)
    t = np.linspace(0, d, n, endpoint=False)
    n_w = int(SAMPLE_RATE * 0.45)
    swp = dynamic_bandpass_sweep(pink_noise(n_w), 250, 2000, 600, 0.45, 0.4) * (np.sin(np.pi * np.linspace(0, 1, n_w))**2)
    sig_w = np.zeros(n)
    sig_w[:n_w] = swp * 0.5
    t_hit = t - 0.42
    hit = np.where(t_hit >= 0, np.sin(2 * np.pi * (75 * np.exp(-6 * np.maximum(0, t_hit)) + 38) * t_hit) * np.exp(-3.5 * t_hit) * 0.7, 0)
    t_ch = t - 0.44
    bell = np.where(t_ch >= 0, 
                    (np.sin(2*np.pi*659.25*t_ch) + 
                     0.7*np.sin(2*np.pi*987.77*t_ch) + 
                     0.5*np.sin(2*np.pi*1479.98*t_ch) + 
                     0.3*np.sin(2*np.pi*2959.96*t_ch)) * np.exp(-2.2 * t_ch) * 0.6, 
                    0)
    combo = ensure_stereo(sig_w + hit + bell)
    return studio_reverb(combo, decay=0.8, wet=0.35)

# ---------------------------------------------------------------------------
# Batch Generator & File Exporter
# ---------------------------------------------------------------------------

def run_all():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    audio_dir = os.path.join(base_dir, "audio")
    os.makedirs(audio_dir, exist_ok=True)
    
    print(f"Starting generation of {len(generators)} sound effects...", flush=True)
    manifest = []
    
    items = list(generators.values())
    
    for idx, meta in enumerate(items, 1):
        cat_dir = os.path.join(audio_dir, meta["cat_name"])
        os.makedirs(cat_dir, exist_ok=True)
        
        filename = f"{idx:02d}_{meta['id']}.wav"
        filepath = os.path.join(cat_dir, filename)
        rel_path = f"audio/{meta['cat_name']}/{filename}"
        
        dur = meta["duration"]
        raw_audio = meta["fn"](dur)
        
        target_len = int(SAMPLE_RATE * dur)
        raw_audio = ensure_stereo(raw_audio)
        if len(raw_audio) < target_len:
            raw_audio = np.pad(raw_audio, ((0, target_len - len(raw_audio)), (0, 0)))
        else:
            raw_audio = raw_audio[:target_len]
            
        fade_len = int(SAMPLE_RATE * 0.005)
        fade_in = np.linspace(0, 1, fade_len)
        fade_out = np.linspace(1, 0, fade_len)
        raw_audio[:fade_len, 0] *= fade_in
        raw_audio[:fade_len, 1] *= fade_in
        raw_audio[-fade_len:, 0] *= fade_out
        raw_audio[-fade_len:, 1] *= fade_out
        
        norm_audio = normalize_audio(raw_audio, target_peak=0.92)
        sf.write(filepath, norm_audio, SAMPLE_RATE, subtype='PCM_24')
        
        manifest.append({
            "index": idx,
            "id": meta["id"],
            "filename": filename,
            "rel_path": rel_path,
            "category_num": meta["cat_num"],
            "category_name": meta["cat_name"],
            "duration": dur,
            "desc_en": meta["desc_en"],
            "desc_bn": meta["desc_bn"]
        })
        if idx % 10 == 0 or idx == len(items):
            print(f"[{idx:03d}/100] Rendered up to {rel_path}", flush=True)
        
    manifest_path = os.path.join(base_dir, "manifest.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)
        
    print("\nSUCCESS: All 100 Sound Effects successfully generated & written to disk!", flush=True)

if __name__ == "__main__":
    run_all()
