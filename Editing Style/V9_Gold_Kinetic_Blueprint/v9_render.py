import os, sys, json, math, time, subprocess, collections, multiprocessing as mp
import numpy as np
import cv2

WORK          = r"C:\Users\user\.gemini\antigravity\brain\1eef391f-12b8-4616-a8ec-f72fc57df3d0\scratch\v9_gold"
TIMELINE_PATH = os.path.join(WORK, "timeline_v9.json")
SPRITE_DIR    = os.path.join(WORK, "sprites")
VID_DIR       = os.path.join(WORK, "media", "videos")
PHOTO_DIR     = os.path.join(WORK, "media", "photos")
WEB_DIR       = os.path.join(WORK, "media", "websites")
PORTRAIT_PATH = r"c:\Users\user\Desktop\videos\Brand Kit\labib_mahmud_portrait.jpg"

PREVIEW_DIR   = os.path.join(WORK, "previews")
CHUNK_DIR     = os.path.join(WORK, "chunks")
AUDIO_MASTER  = os.path.join(WORK, "audio", "master_v9_14lufs.m4a")
FINAL_MP4     = r"c:\Users\user\Desktop\videos\Exports\ai-claude-curzon-hall-gold-kinetic_12m33s_1080p30_final.mp4"

W, H, FPS = 1920, 1080, 30
MAX_OPEN_VIDS = 8

# Exact GOLD_STYLE_REF_F92180E3.mp4 Palette (BGR)
GOLD_BGR     = (48, 196, 244)   # #F4C430
GOLD_DIM_BGR = (40, 125, 154)   # #9A7D28
RED_BGR      = (38,  38, 220)   # #DC2626
WHITE_BGR    = (255, 255, 255)
OBS_BGR      = (17,  14,  13)   # #0D0E11

def cubic_bezier(x1, y1, x2, y2, x):
    x = max(0.0, min(1.0, x))
    if x <= 0.0: return 0.0
    if x >= 1.0: return 1.0
    u = x
    for _ in range(6):
        inv = 1.0 - u
        bx = 3*inv*inv*u*x1 + 3*inv*u*u*x2 + u*u*u
        dbx = 3*inv*inv*x1 + 6*inv*u*(x2 - x1) + 3*u*u*(1.0 - x2)
        if abs(dbx) < 1e-6: break
        u = max(0.0, min(1.0, u - (bx - x) / dbx))
    inv = 1.0 - u
    return 3*inv*inv*u*y1 + 3*inv*u*u*y2 + u*u*u

def ease_out_quart(x):  return cubic_bezier(0.25, 1.00, 0.50, 1.00, x)
def ease_out_expo(x):   return cubic_bezier(0.16, 1.00, 0.30, 1.00, x)
def ease_in_out_cub(x): return cubic_bezier(0.65, 0.00, 0.35, 1.00, x)
def ease_in_out_exp(x): return cubic_bezier(0.87, 0.00, 0.13, 1.00, x)
def ease_pop(x):        return min(1.05, cubic_bezier(0.34, 1.32, 0.64, 1.00, x))

# Sub-pixel smooth floating-point warpAffine camera motion (ZERO photo jitter!)
def smooth_cover(img, tw, th, prog, cam_dir=1, max_zoom=1.08):
    ih, iw = img.shape[:2]
    ep = ease_in_out_cub(prog)
    z = (1.00 + (max_zoom - 1.00) * ep) if cam_dir >= 0 else (max_zoom - (max_zoom - 1.00) * ep)
    pan = (0.025 * (ep - 0.5)) * (1 if cam_dir >= 0 else -1)
    sc = max(tw / float(iw), th / float(ih)) * z
    tx = (tw - iw * sc) * (0.5 + pan)
    ty = (th - ih * sc) * 0.48
    M = np.array([[sc, 0.0, tx], [0.0, sc, ty]], dtype=np.float32)
    return cv2.warpAffine(img, M, (tw, th), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

# Sub-pixel smooth browser scrolling for real live webpages (1440x2000 -> silky 30fps scroll!)
def smooth_web_scroll(tall_img, tw, th, prog, max_scroll_frac=0.45):
    ih, iw = tall_img.shape[:2]
    sc = tw / float(iw)
    scaled_h = ih * sc
    max_y = max(0.0, (scaled_h - th) * max_scroll_frac)
    ep = ease_in_out_cub(max(0.0, min(1.0, (prog - 0.10) / 0.82)))
    sy = max_y * ep
    M = np.array([[sc, 0.0, 0.0], [0.0, sc, -sy]], dtype=np.float32)
    return cv2.warpAffine(tall_img, M, (tw, th), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

class VideoStreamReader:
    def __init__(self, path):
        self.cap = cv2.VideoCapture(path)
        self.n_frames = max(1, int(self.cap.get(cv2.CAP_PROP_FRAME_COUNT)))
        self.cur_idx = -1
        self.last_frame = None

    def read_at(self, idx):
        target = idx % self.n_frames
        if target == self.cur_idx and self.last_frame is not None:
            return self.last_frame
        if target == self.cur_idx + 1:
            ok, fr = self.cap.read()
        else:
            self.cap.set(cv2.CAP_PROP_POS_FRAMES, target)
            ok, fr = self.cap.read()
        if not ok or fr is None:
            self.cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
            ok, fr = self.cap.read()
            target = 0
        if ok and fr is not None:
            self.cur_idx = target
            self.last_frame = fr
        return self.last_frame

    def close(self):
        if self.cap is not None:
            self.cap.release()
            self.cap = None
        self.last_frame = None

def blit(dst, src, x, y, alpha=1.0, scale=1.0, angle=0.0):
    if src is None or alpha <= 0.005 or scale <= 0.01:
        return
    if abs(angle) > 0.2 or abs(scale - 1.0) > 0.004:
        sh, sw = src.shape[:2]
        M = cv2.getRotationMatrix2D((sw * 0.5, sh * 0.5), angle, scale)
        src = cv2.warpAffine(src, M, (sw, sh), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=(0,0,0,0))
    x, y = int(round(x)), int(round(y))
    sh, sw = src.shape[:2]
    dh, dw = dst.shape[:2]
    x1, y1 = max(0, x), max(0, y)
    x2, y2 = min(dw, x + sw), min(dh, y + sh)
    if x2 <= x1 or y2 <= y1:
        return
    sx1, sy1 = x1 - x, y1 - y
    sx2, sy2 = sx1 + (x2 - x1), sy1 + (y2 - y1)
    roi = dst[y1:y2, x1:x2]
    crop = src[sy1:sy2, sx1:sx2]
    if crop.shape[2] == 4:
        a = crop[:, :, 3:4].astype(np.float32) * (alpha / 255.0)
        dst[y1:y2, x1:x2] = (crop[:, :, :3].astype(np.float32) * a + roi.astype(np.float32) * (1.0 - a)).astype(np.uint8)
    else:
        dst[y1:y2, x1:x2] = crop if alpha >= 0.995 else cv2.addWeighted(crop, alpha, roi, 1.0 - alpha, 0)

class V9GoldKineticEngine:
    def __init__(self):
        self.tl = json.load(open(TIMELINE_PATH, encoding="utf-8"))
        self.beats = self.tl["beats"]
        self.duration = self.tl["duration"]
        self.sprites = collections.OrderedDict()
        self.photos  = collections.OrderedDict()
        self.webs    = collections.OrderedDict()
        self.vids    = collections.OrderedDict()
        self.bg_right, self.bg_center = self._make_obsidian_stages()
        self.scrim_bot = self._make_bottom_scrim()
        self.portrait_rgba = self._make_gold_portrait()
        # Subtle atmospheric warm micro-dust particles (exact GOLD_STYLE_REF_F92180E3.mp4!)
        rng = np.random.default_rng(42)
        self.dust = [(rng.uniform(40, W-40), rng.uniform(40, H-40), rng.uniform(5, 16), rng.uniform(1.0, 2.2), rng.uniform(0.18, 0.42)) for _ in range(36)]

    def close(self):
        for r in self.vids.values():
            if r is not None: r.close()
        self.vids.clear()

    def _make_obsidian_stages(self):
        # Deep Matte Obsidian #0D0E11 + soft warm golden radial ambient glow (ZERO ugly CSS grid!)
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        def make_stage(cx, cy, rad, strength):
            d2 = ((xx - cx) / rad) ** 2 + ((yy - cy) / (rad * 0.85)) ** 2
            g = np.exp(-d2 * 1.45) * strength
            b = np.clip(OBS_BGR[0] + g * 28.0, 0, 255)
            gr = np.clip(OBS_BGR[1] + g * 124.0, 0, 255)
            r = np.clip(OBS_BGR[2] + g * 168.0, 0, 255)
            return np.stack([b, gr, r], axis=-1).astype(np.uint8)
        return make_stage(W * 0.68, H * 0.50, 620.0, 0.24), make_stage(W * 0.50, H * 0.50, 640.0, 0.28)

    def _make_bottom_scrim(self):
        # Smooth full-frame dark obsidian overlay + subtle radial edge vignette (exact Facebook.mp4 style!)
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        dx = (xx - W * 0.5) / (W * 0.5)
        dy = (yy - H * 0.5) / (H * 0.5)
        rad = np.sqrt(dx * dx + dy * dy)
        veil = 0.54 + np.clip((rad - 0.35) / 0.95, 0.0, 1.0) * 0.18
        return np.clip(veil, 0.50, 0.74)[:, :, None]

    def _make_gold_portrait(self):
        img = cv2.imread(PORTRAIT_PATH)
        if img is None: return None
        ih, iw = img.shape[:2]
        side = int(iw * 0.88)
        crop = img[int(ih*0.12):min(ih, int(ih*0.12)+side), (iw-side)//2:(iw-side)//2+side]
        sz = 460
        rs = cv2.resize(crop, (sz, sz), interpolation=cv2.INTER_AREA)
        rgba = np.zeros((sz, sz, 4), dtype=np.uint8)
        rgba[:, :, :3] = rs
        yy, xx = np.mgrid[0:sz, 0:sz]
        dist = np.sqrt((xx - sz/2.0)**2 + (yy - sz/2.0)**2)
        rgba[:, :, 3] = (np.clip((sz/2.0 - 2.0 - dist) * 1.4, 0.0, 1.0) * 255.0).astype(np.uint8)
        cv2.circle(rgba, (sz//2, sz//2), sz//2 - 5, (*GOLD_BGR, 255), 8, cv2.LINE_AA)
        return rgba

    def get_sprite(self, k):
        if k in self.sprites:
            self.sprites.move_to_end(k)
            return self.sprites[k]
        p = os.path.join(SPRITE_DIR, f"{k}.png")
        im = cv2.imread(p, cv2.IMREAD_UNCHANGED) if os.path.exists(p) else None
        self.sprites[k] = im
        while len(self.sprites) > 90: self.sprites.popitem(last=False)
        return im

    def get_photo(self, fn):
        if fn in self.photos:
            self.photos.move_to_end(fn)
            return self.photos[fn]
        p = os.path.join(PHOTO_DIR, fn)
        im = cv2.imread(p) if os.path.exists(p) else None
        self.photos[fn] = im
        while len(self.photos) > 8: self.photos.popitem(last=False)
        return im

    def get_web(self, fn):
        if fn in self.webs:
            self.webs.move_to_end(fn)
            return self.webs[fn]
        p = os.path.join(WEB_DIR, fn)
        im = cv2.imread(p) if os.path.exists(p) else None
        self.webs[fn] = im
        while len(self.webs) > 4: self.webs.popitem(last=False)
        return im

    def get_vid(self, fn, f_off):
        if fn in self.vids:
            self.vids.move_to_end(fn)
            r = self.vids[fn]
        else:
            p = os.path.join(VID_DIR, fn)
            r = VideoStreamReader(p) if os.path.exists(p) else None
            self.vids[fn] = r
            while len(self.vids) > MAX_OPEN_VIDS:
                _, old = self.vids.popitem(last=False)
                if old is not None: old.close()
        return r.read_at(f_off) if r is not None else None

    def draw_dust(self, frame, t):
        for x0, y0, spd, rad, op in self.dust:
            y = int((y0 - t * spd) % H)
            x = int((x0 + math.sin(t * 0.4 + y0 * 0.01) * 14) % W)
            col = (int(48 * op + 17), int(170 * op + 14), int(210 * op + 13))
            cv2.circle(frame, (x, y), int(round(rad)), col, -1, cv2.LINE_AA)

    def draw_watermark_num(self, frame, wm):
        if not wm or not wm.isascii(): return
        # Monumental subtle dark-amber watermark number anchored bottom-right (exact GOLD_STYLE_REF!)
        ov = frame.copy()
        cv2.putText(ov, wm, (W - 290, H - 30), cv2.FONT_HERSHEY_DUPLEX, 13.0, (24, 34, 42), 28, cv2.LINE_AA)
        cv2.addWeighted(ov, 0.36, frame, 0.64, 0, frame)

    def draw_segmented_progress(self, frame, global_t, ch, show_top_badge=True):
        # Exact GOLD_STYLE_REF_F92180E3.mp4 top-left badge + top-right 25-segment golden dash bar!
        if show_top_badge:
            sp = self.get_sprite(f"top_ch{ch}")
            if sp is not None: blit(frame, sp, 96, 48)
        n_segs = 24
        seg_w, gap = 22, 8
        x_start = W - 96 - (n_segs * (seg_w + gap) - gap)
        y_top = 74
        prog = min(1.0, max(0.0, global_t / self.duration))
        active_idx = int(prog * n_segs)
        for i in range(n_segs):
            x1 = x_start + i * (seg_w + gap)
            if i < active_idx:
                col = GOLD_BGR
            elif i == active_idx:
                col = WHITE_BGR
            else:
                col = (54, 56, 62)
            cv2.rectangle(frame, (x1, y_top), (x1 + seg_w, y_top + 7), col, -1, cv2.LINE_AA)

    def render_beat(self, b, rel_t, global_t):
        dur = max(0.1, b["e"] - b["s"])
        prog = max(0.0, min(1.0, rel_t / dur))
        arch = b["arch"]
        v_idx = max(0, int(round(rel_t * FPS)))
        amb_y = int(round(math.sin(global_t * 1.1) * 4.0))

        # 1. FULL-BLEED SHARP HD MOVING B-ROLL VIDEO OR REAL WIKIMEDIA PHOTO
        if arch in ("broll_vid", "broll_photo"):
            # Subtle 1.04x editorial flow on non-speech stock B-roll + keep clips <= 6.5s to prevent Meta Rights Manager false-positives
            vid_frame_idx = max(0, int(round(rel_t * FPS * 1.04)))
            src = self.get_vid(b["media"], vid_frame_idx) if arch == "broll_vid" else self.get_photo(b["media"])
            if src is not None:
                cdir = 1 if (int(b["id"][1:]) % 2 == 0) else -1
                frame = smooth_cover(src, W, H, prog, cam_dir=cdir, max_zoom=1.09)
                if arch == "broll_vid":
                    # Cohesive dark-cinema studio grade (subtle contrast + warm gold highlight / cool shadow balance)
                    f32 = frame.astype(np.float32)
                    f32[:, :, 0] *= 0.96   # subtle cool-balance B
                    f32[:, :, 2] *= 1.03   # subtle warm-gold R
                    frame = np.clip((f32 - 128.0) * 1.05 + 125.0, 0, 255).astype(np.uint8)
            else:
                frame = self.bg_center.copy()
            # Smooth full-frame dark atmospheric black overlay + centered bold Lipighor kinetic text (Facebook.mp4 style!)
            frame = (frame.astype(np.float32) * (1.0 - self.scrim_bot) + np.array(OBS_BGR, np.float32) * self.scrim_bot).astype(np.uint8)
            ec = ease_out_quart(rel_t / 0.42)
            sp = self.get_sprite(f"{b['id']}_cap")
            if sp is not None:
                blit(frame, sp, 80, 330 + int(round((1.0 - ec) * 26)), alpha=ec, scale=0.96 + 0.04 * ec)
            self.draw_segmented_progress(frame, global_t, b["ch"], show_top_badge=True)
            return frame

        # 2. REAL LIVE SMOOTH-SCROLLING WEBSITE (ZERO FAKE NEWS CARDS!)
        if arch == "live_web":
            frame = self.bg_center.copy()
            self.draw_dust(frame, global_t)
            eh = ease_out_quart(rel_t / 0.42)
            sp_h = self.get_sprite(f"{b['id']}_hdr")
            if sp_h is not None:
                blit(frame, sp_h, 200, 132 + int(round((1.0 - eh) * 20)), alpha=eh)

            bw, bh = 1520, 766
            bx, by = 200, 260
            ew = ease_out_quart((rel_t - 0.06) / 0.50)
            dy = int(round((1.0 - ew) * 28))
            tall = self.get_web(b["web"])
            if tall is not None:
                body_h = bh - 48
                scr = smooth_web_scroll(tall, bw, body_h, prog, max_scroll_frac=b.get("scroll", 0.45))
                win = np.full((bh, bw, 3), 24, dtype=np.uint8)
                sp_bar = self.get_sprite(f"{b['id']}_bar")
                if sp_bar is not None: win[0:48, 0:bw] = sp_bar[:, :, :3]
                win[48:bh, 0:bw] = scr
                blit(frame, win, bx, by + dy, alpha=ew)
                if ew > 0.7:
                    cv2.rectangle(frame, (bx, by + dy), (bx + bw, by + dy + bh), GOLD_BGR, 3, cv2.LINE_AA)
            self.draw_segmented_progress(frame, global_t, b["ch"], show_top_badge=True)
            return frame

        # 3. GOLD EXPANDING RING CHAPTER HERO (Napkin AI / CapCut exact style!)
        if arch == "gold_ring":
            frame = self.bg_center.copy()
            self.draw_dust(frame, global_t)
            er = ease_out_expo(rel_t / 0.65)
            rad = int(round(390 + (1.0 - er) * 140 + prog * 28))
            cv2.circle(frame, (W // 2, H // 2), rad, GOLD_DIM_BGR, 10, cv2.LINE_AA)
            cv2.circle(frame, (W // 2, H // 2), max(10, rad - 16), (32, 74, 92), 2, cv2.LINE_AA)
            sp = self.get_sprite(f"{b['id']}_ring")
            if sp is not None:
                sc = 0.88 + 0.12 * ease_pop(rel_t / 0.55)
                blit(frame, sp, (W - sp.shape[1]) // 2, (H - sp.shape[0]) // 2 + amb_y, alpha=min(1.0, er * 1.4), scale=sc)
            self.draw_segmented_progress(frame, global_t, b["ch"], show_top_badge=False)
            return frame

        # 4. GOLD MATTE-OBSIDIAN KINETIC STAGE (Left Free-Floating Typography + Right Focused Visual!)
        if arch == "gold_kinetic":
            frame = self.bg_right.copy()
            self.draw_dust(frame, global_t)
            self.draw_watermark_num(frame, b.get("wm", ""))

            et = ease_out_quart(rel_t / 0.48)
            sp_t = self.get_sprite(f"{b['id']}_txt")
            if sp_t is not None:
                blit(frame, sp_t, 110, 360 + int(round((1.0 - et) * 32)) + amb_y, alpha=et)

            ev = ease_pop((rel_t - 0.12) / 0.55)
            sp_v = self.get_sprite(f"{b['id']}_viz")
            if sp_v is not None and ev > 0.01:
                blit(frame, sp_v, 1030, 230 + int(round((1.0 - min(1.0, ev)) * 28)) - amb_y, alpha=min(1.0, ev * 1.3), scale=0.92 + 0.08 * ev)

            self.draw_segmented_progress(frame, global_t, b["ch"], show_top_badge=True)
            return frame

        # 5. GOLD SQUIRCLE BRAND LOGO CASCADE (Exact g1_logos_grid.jpg style!)
        if arch == "gold_logos":
            frame = self.bg_right.copy()
            self.draw_dust(frame, global_t)
            self.draw_watermark_num(frame, b.get("wm", ""))

            et = ease_out_quart(rel_t / 0.48)
            sp_t = self.get_sprite(f"{b['id']}_txt")
            if sp_t is not None:
                blit(frame, sp_t, 110, 360 + int(round((1.0 - et) * 30)) + amb_y, alpha=et)

            n = len(b["logos"])
            xs = [1020 + i * 265 for i in range(n)]
            for i in range(n):
                el = ease_pop((rel_t - 0.15 - i * 0.14) / 0.50)
                if el <= 0.01: continue
                sp_l = self.get_sprite(f"{b['id']}_l{i}")
                if sp_l is not None:
                    tilt = (1.0 - min(1.0, el)) * (14.0 if i % 2 == 0 else -14.0)
                    blit(frame, sp_l, xs[i], 405 + int(round((1.0 - min(1.0, el)) * 34)) + amb_y, alpha=min(1.0, el * 1.3), scale=0.82 + 0.18 * el, angle=tilt)

            self.draw_segmented_progress(frame, global_t, b["ch"], show_top_badge=True)
            return frame

        # 6. GOLD 3-SPOTLIGHT STAGE (Exact g8_spotlight.jpg 25|26|27 volumetric golden beams -> ১|২|৩!)
        if arch == "gold_spotlight":
            frame = self.bg_right.copy()
            self.draw_dust(frame, global_t)
            # Draw 3 volumetric translucent golden spotlight cones from top down onto cards 1, 2, 3!
            xs = [950, 1246, 1542]
            ov = frame.copy()
            for idx, cx in enumerate([x + 133 for x in xs]):
                ep = ease_out_quart((rel_t - 0.18 - idx * 0.25) / 0.45)
                if ep <= 0.01: continue
                pts = np.array([[cx - 48, 0], [cx + 48, 0], [cx + 150, 740], [cx - 150, 740]], np.int32)
                cv2.fillPoly(ov, [pts], (38, 128, 168))
            cv2.addWeighted(ov, 0.22, frame, 0.78, 0, frame)

            et = ease_out_quart(rel_t / 0.48)
            sp_t = self.get_sprite(f"{b['id']}_txt")
            if sp_t is not None:
                blit(frame, sp_t, 110, 360 + int(round((1.0 - et) * 28)) + amb_y, alpha=et)

            for idx, x in enumerate(xs):
                ec = ease_pop((rel_t - 0.22 - idx * 0.28) / 0.50)
                if ec <= 0.01: continue
                sp_c = self.get_sprite(f"{b['id']}_c{idx}")
                if sp_c is not None:
                    blit(frame, sp_c, x, 360 + int(round((1.0 - min(1.0, ec)) * 40)) + amb_y, alpha=min(1.0, ec * 1.3), scale=0.90 + 0.10 * ec)

            self.draw_segmented_progress(frame, global_t, b["ch"], show_top_badge=True)
            return frame

        # 7. BESPOKE GOLD-RING LABIB MAHMUD HOST INTRO
        if arch == "host_intro":
            frame = self.bg_center.copy()
            self.draw_dust(frame, global_t)
            cx, cy = 420, 540
            er = ease_out_expo(rel_t / 0.65)
            cv2.circle(frame, (cx, cy), int(258 + (1.0 - er) * 40), GOLD_DIM_BGR, 5, cv2.LINE_AA)
            if self.portrait_rgba is not None:
                blit(frame, self.portrait_rgba, cx - 230, cy - 230 + int(round((1.0 - er) * 24)) + amb_y, alpha=er)

            eh = ease_out_quart((rel_t - 0.14) / 0.50)
            sp_h = self.get_sprite(f"{b['id']}_hdr")
            if sp_h is not None:
                blit(frame, sp_h, 760, 178 + int(round((1.0 - eh) * 24)), alpha=eh)

            for idx, bio in enumerate(b["bios"]):
                bt = rel_t - bio["t_in"]
                if bt < 0: continue
                eb = ease_out_quart(bt / 0.45)
                sp_b = self.get_sprite(f"{b['id']}_bio{idx}")
                if sp_b is not None:
                    blit(frame, sp_b, 760 + int(round((1.0 - eb) * 32)), 488 + idx * 96, alpha=eb)

            ct = rel_t - b.get("cta_t", 12.2)
            if ct >= 0:
                ec = ease_pop(ct / 0.45)
                sp_c = self.get_sprite(f"{b['id']}_cta")
                if sp_c is not None:
                    blit(frame, sp_c, 760, 804 + int(round((1.0 - min(1.0, ec)) * 20)), alpha=min(1.0, ec * 1.4))

            self.draw_segmented_progress(frame, global_t, b["ch"], show_top_badge=False)
            return frame

        # 8. GOLD MATTE-OBSIDIAN CLOSING FINALE
        frame = self.bg_center.copy()
        self.draw_dust(frame, global_t)
        eo = ease_out_quart(rel_t / 0.55)
        sp_o = self.get_sprite(f"{b['id']}_out")
        if sp_o is not None:
            blit(frame, sp_o, (W - sp_o.shape[1]) // 2, (H - sp_o.shape[0]) // 2 + int(round((1.0 - eo) * 26)) + amb_y, alpha=eo)
        self.draw_segmented_progress(frame, global_t, b["ch"], show_top_badge=False)
        return frame

    def get_frame(self, f_idx):
        t = f_idx / float(FPS)
        lo, hi = 0, len(self.beats) - 1
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if self.beats[mid]["s"] <= t: lo = mid
            else: hi = mid - 1
        b = self.beats[lo]
        rel_t = t - b["s"]
        fr = self.render_beat(b, rel_t, t)

        # Exact g4_slash_wipe.jpg: Diagonal Solid Gold #F4C430 Parallelogram Whip-Wipe (0.36s)!
        if lo > 0 and b.get("tr") == "gold_wipe" and rel_t < 0.38:
            prev = self.beats[lo - 1]
            pfr = self.render_beat(prev, t - prev["s"], t)
            p = ease_in_out_exp(rel_t / 0.38)
            skew = 240
            bar_w = 560
            lead_x = int(round(-skew - bar_w + (W + 2*skew + bar_w) * p))
            # Reveal new frame behind diagonal trailing edge of gold slash!
            out = pfr.copy()
            yy = np.arange(H, dtype=np.int32)[:, None]
            xx = np.arange(W, dtype=np.int32)[None, :]
            edge_x = lead_x + int(bar_w * 0.5) - (yy * skew // H)
            out = np.where((xx < edge_x)[:, :, None], fr, pfr)
            pts = np.array([
                [lead_x + skew, 0],
                [lead_x + skew + bar_w, 0],
                [lead_x + bar_w, H],
                [lead_x, H]
            ], np.int32)
            cv2.fillPoly(out, [pts], GOLD_BGR)
            fr = out
        return fr

def run_preview():
    os.makedirs(PREVIEW_DIR, exist_ok=True)
    eng = V9GoldKineticEngine()
    print(f"Stress testing ALL {len(eng.beats)} V9 Gold Kinetic beats ({len(eng.beats)*2} frames)...", flush=True)
    t0 = time.time()
    for b in eng.beats:
        f0 = max(0, min(eng.tl["total_frames"] - 1, int(math.ceil(b["s"] * FPS))))
        for f in (f0, min(eng.tl["total_frames"] - 1, f0 + 1)):
            im = eng.get_frame(f)
            assert im.shape == (H, W, 3) and im.dtype == np.uint8
    print(f"V9 STRESS TEST PASSED 100% ({len(eng.beats)*2} frames in {time.time()-t0:.1f}s)!", flush=True)

    PICKS = [
        ("v9_01_hook_vid",    2.0),
        ("v9_02_gold_red",    6.0),
        ("v9_03_bdnews_live",17.8),
        ("v9_04_eye_q",      21.5),
        ("v9_05_host_intro", 46.0),
        ("v9_06_ch1_ring",   50.8),
        ("v9_07_logos_sq",   61.5),
        ("v9_08_tbs_live",  112.5),
        ("v9_09_devices",   123.0),
        ("v9_10_du_photo",  165.0),
        ("v9_11_gold_wipe", 221.24),
        ("v9_12_zero_exp",  294.0),
        ("v9_13_pipe_3",    379.0),
        ("v9_14_priv_live", 387.5),
        ("v9_15_spotlight", 684.0),
        ("v9_16_outro",     748.5),
    ]
    thumbs = []
    for nm, sec in PICKS:
        fr = eng.get_frame(int(round(sec * FPS)))
        cv2.imwrite(os.path.join(PREVIEW_DIR, f"{nm}.jpg"), fr, [cv2.IMWRITE_JPEG_QUALITY, 92])
        thumbs.append((nm, fr))
    eng.close()

    tw, th = 480, 270
    grid = np.full((4*th, 4*tw, 3), 18, dtype=np.uint8)
    for idx, (nm, fr) in enumerate(thumbs):
        r, c = divmod(idx, 4)
        grid[r*th:(r+1)*th, c*tw:(c+1)*tw] = cv2.resize(fr, (tw, th), interpolation=cv2.INTER_AREA)
        cv2.putText(grid, nm, (c*tw+8, r*th+24), cv2.FONT_HERSHEY_SIMPLEX, 0.55, (0,0,0), 3, cv2.LINE_AA)
        cv2.putText(grid, nm, (c*tw+8, r*th+24), cv2.FONT_HERSHEY_SIMPLEX, 0.55, GOLD_BGR, 1, cv2.LINE_AA)
    out_sheet = os.path.join(PREVIEW_DIR, "v9_gold_preview_16.jpg")
    cv2.imwrite(out_sheet, grid, [cv2.IMWRITE_JPEG_QUALITY, 92])
    print(f"V9 GOLD 16-FRAME PREVIEW SHEET READY -> {out_sheet}", flush=True)

def render_chunk(args):
    cid, f_start, f_end = args
    out_mp4 = os.path.join(CHUNK_DIR, f"chunk_{cid:02d}.mp4")
    eng = V9GoldKineticEngine()
    cmd = [
        "ffmpeg","-y","-v","error",
        "-f","rawvideo","-vcodec","rawvideo","-s",f"{W}x{H}","-pix_fmt","bgr24","-r",str(FPS),"-i","-",
        "-c:v","libx264","-preset","veryfast","-crf","16","-pix_fmt","yuv420p",
        "-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-movflags","+faststart",
        out_mp4
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    t0 = time.time()
    total = f_end - f_start
    try:
        for i, f in enumerate(range(f_start, f_end)):
            proc.stdin.write(eng.get_frame(f).tobytes())
            if (i + 1) % 600 == 0 or (i + 1) == total:
                dt = max(0.01, time.time() - t0)
                print(f"  [V9-Gold Chunk {cid:02d}] {i+1}/{total} ({(i+1)/dt:.1f} fps)", flush=True)
    finally:
        eng.close()
        proc.stdin.close()
    rc = proc.wait()
    if rc != 0: raise RuntimeError(f"Chunk {cid} failed rc={rc}")
    return out_mp4

def run_render():
    os.makedirs(CHUNK_DIR, exist_ok=True)
    os.makedirs(os.path.dirname(FINAL_MP4), exist_ok=True)
    tl = json.load(open(TIMELINE_PATH, encoding="utf-8"))
    total_frames = tl["total_frames"]
    n_chunks = 8
    step = (total_frames + n_chunks - 1) // n_chunks
    tasks = [(cid, cid*step, min(total_frames, (cid+1)*step)) for cid in range(n_chunks) if cid*step < total_frames]
    print(f"Rendering {total_frames} V9 Gold Kinetic frames ({tl['duration']:.2f}s @ {FPS}fps) across {len(tasks)} chunks on 4 workers...", flush=True)
    t0 = time.time()
    with mp.Pool(processes=4) as pool:
        chunk_files = pool.map(render_chunk, tasks)
    concat_txt = os.path.join(CHUNK_DIR, "concat.txt")
    with open(concat_txt, "w", encoding="utf-8") as f:
        for cf in sorted(chunk_files):
            f.write(f"file '{cf.replace(os.sep, '/')}'\n")
    vid_only = os.path.join(CHUNK_DIR, "video_only_v9.mp4")
    subprocess.run(["ffmpeg","-y","-v","error","-f","concat","-safe","0","-i",concat_txt,"-c","copy",vid_only], check=True)
    subprocess.run([
        "ffmpeg","-y","-v","error","-i",vid_only,"-i",AUDIO_MASTER,
        "-map","0:v:0","-map","1:a:0","-c:v","copy","-c:a","copy","-shortest","-movflags","+faststart", FINAL_MP4
    ], check=True)
    print(f"\nFINAL V9 GOLD KINETIC MP4 DONE in {(time.time()-t0)/60:.1f} min -> {FINAL_MP4}", flush=True)

if __name__ == "__main__":
    mode = sys.argv[1] if len(sys.argv) > 1 else "preview"
    if mode == "preview": run_preview()
    elif mode == "render": run_render()
