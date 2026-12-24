import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const WebSocket = require('c:/Users/user/Desktop/videos/tools/remotion/node_modules/ws');

const CHROME_EXE = 'c:/Users/user/Desktop/videos/tools/remotion/node_modules/.remotion/chrome-headless-shell/158.0.8127.2-remotion-v3/win64/chrome-headless-shell-win64/chrome-headless-shell.exe';
const WORK       = 'C:/Users/user/.gemini/antigravity/brain/1eef391f-12b8-4616-a8ec-f72fc57df3d0/scratch/v9_gold';
const SPRITE_DIR = path.join(WORK, 'sprites');
const LOGO_DIR   = path.join(WORK, 'media', 'logos');
const FONT_DIR   = 'c:/Users/user/Desktop/videos/Brand Kit/Fonts';

fs.mkdirSync(SPRITE_DIR, { recursive: true });
const tl = JSON.parse(fs.readFileSync(path.join(WORK, 'timeline_v9.json'), 'utf8'));

function escPlain(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
function esc(s) {
  return escPlain(s).replace(/\n/g, '<br>');
}

function fontUri(fn) {
  const fp = path.join(FONT_DIR, fn);
  const mime = fn.endsWith('.woff2') ? 'font/woff2' : 'font/ttf';
  return `data:${mime};base64,${fs.readFileSync(fp).toString('base64')}`;
}

function logoUri(key) {
  const p = path.join(LOGO_DIR, `${key}.svg`);
  if (!fs.existsSync(p)) return '';
  return `data:image/svg+xml;base64,${fs.readFileSync(p).toString('base64')}`;
}

// Wrap ASCII English words inside Poppins Black so mixed Bengali + English matches GOLD_STYLE_REF_F92180E3.mp4!
function mixText(str) {
  return escPlain(str)
    .replace(/([A-Za-z][A-Za-z0-9.\-+&/]*)/g, `<span style="font-family:'Poppins',sans-serif;font-weight:900;font-size:0.93em;">$1</span>`)
    .replace(/\n/g, '<br>');
}

// Exact GOLD_STYLE_REF_F92180E3.mp4 Palette
const GOLD  = '#F4C430';
const RED   = '#DC2626';
const WHITE = '#FFFFFF';
const LEAD  = '#D8D4CC';
const GREEN = '#22C55E';

const JOBS = [];

// 1. Minimal Top-Left Chapter Badge Sprites (Exact GOLD_STYLE_REF_F92180E3.mp4 #01/05 + White Squircle Icon + Title!)
for (const [ck, cm] of Object.entries(tl.ch_meta)) {
  const ic = logoUri(cm.icon);
  JOBS.push({
    id: `top_ch${ck}`, w: 720, h: 72,
    html: `<div style="height:72px;display:inline-flex;align-items:center;gap:14px;">
      <span style="background:${GOLD};color:#111216;font-family:'Poppins','AdorNoirrit',sans-serif;font-size:26px;font-weight:900;padding:8px 18px;border-radius:10px;line-height:1.1;white-space:nowrap;">${esc(cm.tag)}</span>
      <span style="width:54px;height:54px;border-radius:14px;background:#FFFFFF;border:2.5px solid ${GOLD};display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${ic ? `<img src="${ic}" style="width:32px;height:32px;object-fit:contain;display:block;"/>` : ''}
      </span>
      <span style="font-family:'AdorNoirrit','Poppins',sans-serif;font-size:32px;font-weight:800;color:${WHITE};white-space:nowrap;">${mixText(cm.title)}</span>
    </div>`
  });
}

// Helper: Left-Stage Small-Over-Huge Contrasting Typography (NO CARD BOX AROUND TEXT — exact GOLD_STYLE_REF!)
function buildKineticTextHtml(lead, w1, w2, hl, maxW = 860, bigSz = 82) {
  const totalLen = (w1 + ' ' + w2).length;
  const fsz = totalLen > 24 ? Math.round(bigSz * 0.78) : (totalLen > 17 ? Math.round(bigSz * 0.88) : bigSz);
  const w2Html = hl === 'red'
    ? `<span style="display:inline-block;background:${RED};color:${WHITE};padding:4px 22px 6px 22px;border-radius:3px;transform:rotate(-2.6deg);margin-left:6px;">${mixText(w2)}</span>`
    : `<span style="color:${GOLD};">${mixText(w2)}</span>`;
  return `<div style="width:${maxW}px;height:360px;padding:18px 12px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;">
    <div style="font-family:'CharuLead','AdorNoirrit',sans-serif;font-size:44px;font-weight:400;color:${LEAD};line-height:1.36;margin-bottom:10px;">${mixText(lead)}</div>
    <div style="font-family:'AdorNoirrit','Poppins',sans-serif;font-size:${fsz}px;font-weight:800;color:${WHITE};line-height:1.30;">
      <span>${mixText(w1)}</span> ${w2Html}
    </div>
  </div>`;
}

// Helper: Focused Minimal Right-Stage Bespoke Visual Metaphors (Exact GOLD_STYLE_REF_F92180E3.mp4 style!)
function buildRightVizHtml(viz) {
  const wrap = (inner) => `<div style="width:760px;height:620px;display:flex;align-items:center;justify-content:center;">${inner}</div>`;
  const cUri = logoUri('claude');
  const aUri = logoUri('anthropic');
  const sUri = logoUri('shield');

  if (viz === 'alert_pulse') {
    return wrap(`<svg width="520" height="520" viewBox="0 0 520 520">
      <circle cx="260" cy="260" r="220" fill="none" stroke="${GOLD}" stroke-opacity="0.18" stroke-width="3" stroke-dasharray="10 10"/>
      <circle cx="260" cy="260" r="158" fill="none" stroke="${RED}" stroke-opacity="0.38" stroke-width="4"/>
      <circle cx="260" cy="260" r="96" fill="#181517" stroke="${RED}" stroke-width="5"/>
      <rect x="249" y="206" width="22" height="72" rx="11" fill="${RED}"/>
      <circle cx="260" cy="306" r="13" fill="${GOLD}"/>
    </svg>`);
  }
  if (viz === 'question_eye') {
    // Exact g6_taka_tilt.jpg golden eye + radiating ticks + question badge below!
    return wrap(`<div style="display:flex;flex-direction:column;align-items:center;gap:28px;">
      <svg width="460" height="310" viewBox="0 0 460 310">
        <line x1="230" y1="18" x2="230" y2="54" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>
        <line x1="115" y1="48" x2="136" y2="78" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>
        <line x1="345" y1="48" x2="324" y2="78" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>
        <line x1="48" y1="158" x2="84" y2="158" stroke="${GOLD}" stroke-opacity="0.55" stroke-width="6" stroke-linecap="round"/>
        <line x1="376" y1="158" x2="412" y2="158" stroke="${GOLD}" stroke-opacity="0.55" stroke-width="6" stroke-linecap="round"/>
        <path d="M72 158 Q230 34 388 158 Q230 282 72 158 Z" fill="#F8F4EA" stroke="${GOLD}" stroke-width="8"/>
        <circle cx="230" cy="158" r="56" fill="#5D3D1A"/>
        <circle cx="230" cy="158" r="24" fill="#141418"/>
        <circle cx="252" cy="138" r="12" fill="#FFFFFF"/>
      </svg>
      <div style="background:${GOLD};color:#111216;font-family:'Poppins',sans-serif;font-size:44px;font-weight:900;width:82px;height:82px;border-radius:20px;display:flex;align-items:center;justify-content:center;">?</div>
    </div>`);
  }
  if (viz === 'lock_crack') {
    return wrap(`<svg width="440" height="440" viewBox="0 0 440 440">
      <circle cx="220" cy="220" r="186" fill="none" stroke="${GOLD}" stroke-opacity="0.22" stroke-width="4"/>
      <path d="M150 205 V150 A70 70 0 0 1 290 150 V205" fill="none" stroke="${GOLD}" stroke-width="18" stroke-linecap="round"/>
      <rect x="120" y="200" width="200" height="156" rx="26" fill="#18191F" stroke="${GOLD}" stroke-width="6"/>
      <path d="M225 200 L204 252 L238 282 L212 356" fill="none" stroke="${RED}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`);
  }
  if (viz === 'steps_5') {
    const nums = ['১','২','৩','৪','৫'];
    return wrap(`<div style="display:flex;align-items:center;gap:18px;">
      ${nums.map((n,i)=>`<div style="width:104px;height:132px;border-radius:18px;background:${i===0?'#252116':'#15161B'};border:2.5px solid ${i<2?GOLD:'#3A3D48'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;">
        <span style="font-family:'AdorNoirrit',sans-serif;font-size:48px;font-weight:800;color:${i<2?GOLD:'#7C8291'};">${n}</span>
        <span style="width:36px;height:4px;border-radius:2px;background:${i<2?GOLD:'#343742'};"></span>
      </div>`).join('')}
    </div>`);
  }
  if (viz === 'chat_prompt') {
    // Exact 00:21.46 Gamma minimal gold-bordered typing bar!
    return wrap(`<div style="width:660px;display:flex;flex-direction:column;gap:24px;">
      <div style="display:flex;align-items:center;gap:16px;">
        <span style="width:54px;height:54px;border-radius:14px;background:#FFFFFF;border:2.5px solid ${GOLD};display:inline-flex;align-items:center;justify-content:center;">
          ${cUri ? `<img src="${cUri}" style="width:32px;height:32px;"/>` : ''}
        </span>
        <span style="font-family:'Poppins',sans-serif;font-size:30px;font-weight:800;color:${WHITE};">Claude AI Chat</span>
      </div>
      <div style="width:100%;height:96px;border-radius:16px;background:#14151A;border:2.5px solid ${GOLD};padding:0 30px;display:flex;align-items:center;justify-content:space-between;">
        <span style="font-family:'AdorNoirrit','Poppins',sans-serif;font-size:34px;font-weight:700;color:${GOLD};">✦ চ্যাট বার্তা বিশ্লেষণ হচ্ছে...</span>
        <span style="width:4px;height:42px;background:${RED};"></span>
      </div>
      <div style="display:flex;gap:14px;">
        <span style="background:${RED};color:#FFFFFF;font-family:'Poppins',sans-serif;font-size:22px;font-weight:800;padding:8px 18px;border-radius:6px;">FLAGGED</span>
        <span style="border:1.5px solid #444754;color:${LEAD};font-family:'AdorNoirrit',sans-serif;font-size:24px;font-weight:600;padding:8px 18px;border-radius:6px;">নিরাপত্তা সতর্কতা</span>
      </div>
    </div>`);
  }
  if (viz === 'alert_meter') {
    return wrap(`<svg width="460" height="460" viewBox="0 0 460 460">
      <circle cx="230" cy="230" r="176" fill="none" stroke="#262830" stroke-width="24"/>
      <circle cx="230" cy="230" r="176" fill="none" stroke="${RED}" stroke-width="24" stroke-dasharray="980 120" stroke-linecap="round" transform="rotate(-90 230 230)"/>
      <text x="230" y="248" text-anchor="middle" fill="${WHITE}" font-family="Poppins" font-size="88" font-weight="900">100%</text>
      <text x="230" y="302" text-anchor="middle" fill="${GOLD}" font-family="AdorNoirrit" font-size="34" font-weight="700">সতর্কতা সংকেত</text>
    </svg>`);
  }
  if (viz === 'clock_3pm') {
    // Exact 03:43.79 Final Round AI minimal dark square + gold icon + 3:00 PM!
    return wrap(`<div style="width:390px;height:390px;border-radius:28px;background:#16171E;border:2.5px solid ${GOLD};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;">
      <svg width="108" height="108" viewBox="0 0 108 108">
        <rect x="14" y="20" width="80" height="72" rx="14" fill="none" stroke="${GOLD}" stroke-width="6"/>
        <line x1="14" y1="44" x2="94" y2="44" stroke="${GOLD}" stroke-width="6"/>
        <line x1="36" y1="10" x2="36" y2="28" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>
        <line x1="72" y1="10" x2="72" y2="28" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>
      </svg>
      <div style="font-family:'Poppins',sans-serif;font-size:62px;font-weight:900;color:${WHITE};line-height:1;">3:00 PM</div>
      <div style="font-family:'AdorNoirrit',sans-serif;font-size:32px;font-weight:700;color:${RED};">বুধবার • ৯ ডিসেম্বর</div>
    </div>`);
  }
  if (viz === 'shield_sru') {
    return wrap(`<div style="display:flex;flex-direction:column;align-items:center;gap:22px;">
      <svg width="260" height="290" viewBox="0 0 260 290">
        <path d="M130 16 L236 58 V138 C236 206 186 254 130 274 C74 254 24 206 24 138 V58 Z" fill="#171920" stroke="${GOLD}" stroke-width="8"/>
        <text x="130" y="156" text-anchor="middle" fill="${GOLD}" font-family="Poppins" font-size="60" font-weight="900">SRU</text>
      </svg>
      <div style="font-family:'Poppins',sans-serif;font-size:28px;font-weight:800;color:${LEAD};">DMP SPECIAL RESPONSE UNIT</div>
    </div>`);
  }
  if (viz === 'devices_3') {
    return wrap(`<div style="display:flex;align-items:flex-end;gap:34px;">
      <div style="width:128px;height:230px;border-radius:22px;background:#16171E;border:4px solid ${GOLD};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;">
        <div style="width:42px;height:6px;border-radius:3px;background:#3A3E4C;position:relative;top:-66px;"></div>
        <div style="font-family:'AdorNoirrit',sans-serif;font-size:44px;font-weight:800;color:${GOLD};">২টি</div>
        <div style="font-family:'AdorNoirrit',sans-serif;font-size:26px;font-weight:700;color:${WHITE};">ফোন</div>
      </div>
      <div style="width:320px;height:220px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;">
        <div style="width:280px;height:190px;border-radius:16px 16px 4px 4px;background:#16171E;border:4px solid ${GOLD};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;">
          <div style="font-family:'AdorNoirrit',sans-serif;font-size:50px;font-weight:800;color:${WHITE};">১টি</div>
          <div style="font-family:'AdorNoirrit',sans-serif;font-size:28px;font-weight:700;color:${GOLD};">ল্যাপটপ</div>
        </div>
        <div style="width:320px;height:16px;border-radius:0 0 10px 10px;background:${GOLD};"></div>
      </div>
    </div>`);
  }
  if (viz === 'person_solo') {
    // Exact 02:17.95 HeyGen thin golden line portrait frame!
    return wrap(`<div style="width:360px;height:400px;border-radius:22px;background:#14151B;border:2.5px solid ${GOLD};padding:26px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;">
      <svg width="190" height="190" viewBox="0 0 190 190">
        <circle cx="95" cy="64" r="36" fill="none" stroke="${GOLD}" stroke-width="5"/>
        <path d="M32 168 C32 126 158 126 158 168" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/>
      </svg>
      <div style="font-family:'AdorNoirrit',sans-serif;font-size:34px;font-weight:700;color:${WHITE};">প্রাথমিক তদন্ত</div>
    </div>`);
  }
  if (viz === 'doc_summary') {
    // Exact g5_red_tilt.jpg Claude minimalist warm paper sheet with colorful animated highlight bars!
    return wrap(`<div style="width:360px;height:460px;border-radius:20px;background:#F3EFE4;padding:42px 38px;display:flex;flex-direction:column;gap:24px;">
      <div style="width:65%;height:14px;border-radius:7px;background:#A6A298;"></div>
      <div style="width:88%;height:12px;border-radius:6px;background:#C8C4B8;"></div>
      <div style="margin-top:16px;width:58%;height:20px;border-radius:10px;background:${GREEN};"></div>
      <div style="width:94%;height:12px;border-radius:6px;background:#BDB9AE;"></div>
      <div style="width:82%;height:12px;border-radius:6px;background:#BDB9AE;"></div>
      <div style="margin-top:16px;width:62%;height:20px;border-radius:10px;background:${RED};"></div>
      <div style="width:92%;height:12px;border-radius:6px;background:#BDB9AE;"></div>
      <div style="width:74%;height:12px;border-radius:6px;background:#BDB9AE;"></div>
    </div>`);
  }
  if (viz === 'split_2paths') {
    return wrap(`<div style="display:flex;gap:34px;">
      <div style="width:270px;height:280px;border-radius:20px;background:#15171E;border:2.5px solid ${GOLD};padding:28px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px;text-align:center;">
        <div style="font-family:'AdorNoirrit',sans-serif;font-size:64px;font-weight:800;color:${GOLD};">১</div>
        <div style="font-family:'AdorNoirrit',sans-serif;font-size:32px;font-weight:700;color:${WHITE};line-height:1.35;">পুলিশ সদর দপ্তরে সরাসরি সতর্কতা</div>
      </div>
      <div style="width:270px;height:280px;border-radius:20px;background:#15171E;border:2.5px solid ${GOLD};padding:28px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:14px;text-align:center;">
        <div style="font-family:'AdorNoirrit',sans-serif;font-size:64px;font-weight:800;color:${GOLD};">২</div>
        <div style="font-family:'AdorNoirrit',sans-serif;font-size:32px;font-weight:700;color:${WHITE};line-height:1.35;">Interpol NCB ঢাকার মাধ্যমে তথ্য</div>
      </div>
    </div>`);
  }
  if (viz === 'globe_link') {
    // Exact 03:07.00 ResearchRabbit connected constellation graph!
    return wrap(`<svg width="620" height="440" viewBox="0 0 620 440">
      <line x1="120" y1="220" x2="310" y2="220" stroke="${GOLD}" stroke-width="4" stroke-dasharray="10 8"/>
      <line x1="310" y1="220" x2="500" y2="220" stroke="${GOLD}" stroke-width="4" stroke-dasharray="10 8"/>
      <circle cx="120" cy="220" r="68" fill="#171920" stroke="${GOLD}" stroke-width="5"/>
      <text x="120" y="232" text-anchor="middle" fill="${WHITE}" font-family="Poppins" font-size="34" font-weight="900">FBI</text>
      <circle cx="310" cy="220" r="82" fill="#231E12" stroke="${GOLD}" stroke-width="6"/>
      <text x="310" y="216" text-anchor="middle" fill="${GOLD}" font-family="Poppins" font-size="26" font-weight="900">INTERPOL</text>
      <text x="310" y="248" text-anchor="middle" fill="${WHITE}" font-family="Poppins" font-size="22" font-weight="700">NCB</text>
      <circle cx="500" cy="220" r="68" fill="#171920" stroke="${GREEN}" stroke-width="5"/>
      <text x="500" y="230" text-anchor="middle" fill="${WHITE}" font-family="AdorNoirrit" font-size="32" font-weight="800">ঢাকা</text>
    </svg>`);
  }
  if (viz === 'route_unknown') {
    return wrap(`<svg width="580" height="360" viewBox="0 0 580 360">
      <path d="M70 250 Q220 70 360 180 T510 120" fill="none" stroke="${GOLD}" stroke-width="6" stroke-dasharray="14 12"/>
      <circle cx="70" cy="250" r="24" fill="${GOLD}"/>
      <circle cx="510" cy="120" r="56" fill="#1B1718" stroke="${RED}" stroke-width="6"/>
      <text x="510" y="140" text-anchor="middle" fill="${WHITE}" font-family="Poppins" font-size="56" font-weight="900">?</text>
    </svg>`);
  }
  if (viz === 'bomb_check') {
    return wrap(`<svg width="420" height="420" viewBox="0 0 420 420">
      <circle cx="210" cy="210" r="170" fill="none" stroke="${RED}" stroke-opacity="0.35" stroke-width="4" stroke-dasharray="14 10"/>
      <circle cx="210" cy="210" r="118" fill="#191619" stroke="${RED}" stroke-width="6"/>
      <text x="210" y="242" text-anchor="middle" fill="${GOLD}" font-family="Poppins" font-size="112" font-weight="900">?</text>
    </svg>`);
  }
  if (viz === 'zero_explosive') {
    return wrap(`<div style="width:420px;height:420px;border-radius:50%;background:#131B16;border:8px solid ${GREEN};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;">
      <div style="font-family:'AdorNoirrit',sans-serif;font-size:112px;font-weight:800;color:${GREEN};line-height:1;">০%</div>
      <div style="font-family:'AdorNoirrit',sans-serif;font-size:36px;font-weight:800;color:${WHITE};">কোনো বিস্ফোরক নেই</div>
    </div>`);
  }
  if (viz === 'no_phone') {
    return wrap(`<svg width="420" height="420" viewBox="0 0 420 420">
      <circle cx="210" cy="210" r="156" fill="#191518" stroke="${RED}" stroke-width="14"/>
      <path d="M150 155 C146 218 202 274 265 270 L282 246 L252 224 L234 238 C210 226 194 210 182 186 L196 168 L174 138 Z" fill="${GOLD}"/>
      <line x1="100" y1="100" x2="320" y2="320" stroke="${RED}" stroke-width="16" stroke-linecap="round"/>
    </svg>`);
  }
  if (viz === 'pipeline_3') {
    // Exact 04:26.71 Zapier 3 crisp colored square icons connected by dotted lines!
    return wrap(`<div style="display:flex;align-items:center;gap:22px;">
      <div style="display:flex;flex-direction:column;align-items:center;gap:16px;">
        <div style="width:136px;height:136px;border-radius:26px;background:${GOLD};display:flex;align-items:center;justify-content:center;font-family:'Poppins',sans-serif;font-size:52px;font-weight:900;color:#111216;">AI</div>
        <div style="font-family:'AdorNoirrit',sans-serif;font-size:30px;font-weight:700;color:${WHITE};">চিহ্নিত করে</div>
      </div>
      <div style="font-family:'Poppins',sans-serif;font-size:40px;font-weight:900;color:${GOLD};margin-bottom:44px;">•••</div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:16px;">
        <div style="width:136px;height:136px;border-radius:26px;background:${GREEN};display:flex;align-items:center;justify-content:center;font-family:'AdorNoirrit',sans-serif;font-size:40px;font-weight:800;color:#FFFFFF;">মানুষ</div>
        <div style="font-family:'AdorNoirrit',sans-serif;font-size:30px;font-weight:700;color:${WHITE};">যাচাই করে</div>
      </div>
      <div style="font-family:'Poppins',sans-serif;font-size:40px;font-weight:900;color:${GOLD};margin-bottom:44px;">•••</div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:16px;">
        <div style="width:136px;height:136px;border-radius:26px;background:${RED};display:flex;align-items:center;justify-content:center;font-family:'AdorNoirrit',sans-serif;font-size:38px;font-weight:800;color:#FFFFFF;">পুলিশ</div>
        <div style="font-family:'AdorNoirrit',sans-serif;font-size:30px;font-weight:700;color:${WHITE};">খবর পায়</div>
      </div>
    </div>`);
  }
  if (viz === 'warrant_bypass') {
    return wrap(`<div style="width:420px;padding:38px;border-radius:24px;background:#171519;border:3px solid ${RED};display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center;">
      <div style="background:${RED};color:#FFFFFF;font-family:'Poppins',sans-serif;font-size:26px;font-weight:900;padding:8px 24px;border-radius:6px;">EMERGENCY EXCEPTION</div>
      <div style="font-family:'AdorNoirrit',sans-serif;font-size:52px;font-weight:800;color:${WHITE};line-height:1.3;">আদালতের আদেশ ছাড়াই</div>
      <div style="font-family:'AdorNoirrit',sans-serif;font-size:32px;font-weight:700;color:${GOLD};">তথ্য দেওয়া যায়</div>
    </div>`);
  }
  if (viz === 'terms_doc') {
    return wrap(`<div style="width:400px;height:470px;border-radius:20px;background:#F3EFE4;padding:36px 34px;display:flex;flex-direction:column;gap:20px;">
      <div style="font-family:'Poppins',sans-serif;font-size:26px;font-weight:900;color:#111216;">PRIVACY POLICY</div>
      <div style="width:92%;height:12px;border-radius:6px;background:#C5C1B5;"></div>
      <div style="width:80%;height:12px;border-radius:6px;background:#C5C1B5;"></div>
      <div style="background:${GOLD};padding:14px 16px;border-radius:8px;font-family:'AdorNoirrit',sans-serif;font-size:28px;font-weight:800;color:#111216;line-height:1.35;">গুরুতর ক্ষতি ঠেকাতে আইনশৃঙ্খলা বাহিনীকে তথ্য দেওয়া হতে পারে</div>
      <div style="width:88%;height:12px;border-radius:6px;background:#C5C1B5;"></div>
      <div style="width:66%;height:12px;border-radius:6px;background:#C5C1B5;"></div>
    </div>`);
  }
  if (viz === 'balance_scale') {
    return wrap(`<svg width="560" height="400" viewBox="0 0 560 400">
      <line x1="280" y1="70" x2="280" y2="330" stroke="${GOLD}" stroke-width="8" stroke-linecap="round"/>
      <line x1="190" y1="330" x2="370" y2="330" stroke="${GOLD}" stroke-width="10" stroke-linecap="round"/>
      <line x1="100" y1="120" x2="460" y2="120" stroke="${GOLD}" stroke-width="8" stroke-linecap="round"/>
      <rect x="44" y="160" width="166" height="86" rx="16" fill="#132219" stroke="${GREEN}" stroke-width="4"/>
      <text x="127" y="214" text-anchor="middle" fill="${WHITE}" font-family="AdorNoirrit" font-size="32" font-weight="800">জীবন রক্ষা</text>
      <rect x="350" y="160" width="166" height="86" rx="16" fill="#231517" stroke="${RED}" stroke-width="4"/>
      <text x="433" y="214" text-anchor="middle" fill="${WHITE}" font-family="AdorNoirrit" font-size="32" font-weight="800">গোপনীয়তা</text>
    </svg>`);
  }
  if (viz === 'life_save') {
    return wrap(`<svg width="400" height="400" viewBox="0 0 400 400">
      <circle cx="200" cy="200" r="160" fill="#121D17" stroke="${GREEN}" stroke-width="6"/>
      <path d="M200 286 C200 286 108 228 108 164 C108 130 136 106 166 106 C185 106 196 118 200 128 C204 118 215 106 234 106 C264 106 292 130 292 164 C292 228 200 286 200 286 Z" fill="${GREEN}"/>
    </svg>`);
  }
  if (viz === 'poll_2') {
    // Exact 02:54.74 Scite AI green vs red glowing comparison cards!
    return wrap(`<div style="display:flex;flex-direction:column;align-items:center;gap:28px;">
      <div style="display:flex;gap:28px;">
        <div style="width:270px;height:210px;border-radius:18px;background:#132018;border:3px solid ${GREEN};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;">
          <div style="width:58px;height:58px;border-radius:50%;background:${GREEN};color:#111;font-family:'Poppins',sans-serif;font-size:34px;font-weight:900;display:flex;align-items:center;justify-content:center;">1</div>
          <div style="font-family:'AdorNoirrit',sans-serif;font-size:36px;font-weight:800;color:${WHITE};">পুলিশে জানানো ঠিক</div>
        </div>
        <div style="width:270px;height:210px;border-radius:18px;background:#221417;border:3px solid ${RED};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;">
          <div style="width:58px;height:58px;border-radius:50%;background:${RED};color:#FFF;font-family:'Poppins',sans-serif;font-size:34px;font-weight:900;display:flex;align-items:center;justify-content:center;">2</div>
          <div style="font-family:'AdorNoirrit',sans-serif;font-size:36px;font-weight:800;color:${WHITE};">গোপনীয়তায় হস্তক্ষেপ</div>
        </div>
      </div>
      <div style="width:568px;height:18px;border-radius:9px;background:${RED};overflow:hidden;">
        <div style="width:62%;height:100%;background:${GREEN};"></div>
      </div>
    </div>`);
  }
  return wrap(`<div style="width:220px;height:220px;border-radius:50%;border:6px solid ${GOLD};"></div>`);
}

// 2. Build ALL 124 Beat Content Sprites!
for (const b of tl.beats) {
  if (b.arch === 'gold_kinetic') {
    JOBS.push({
      id: `${b.id}_txt`, w: 860, h: 360,
      html: buildKineticTextHtml(b.lead, b.w1, b.w2, b.hl, 860, 82)
    });
    JOBS.push({
      id: `${b.id}_viz`, w: 760, h: 620,
      html: buildRightVizHtml(b.viz)
    });
  }
  else if (b.arch === 'gold_ring') {
    // Exact g3_ring_logo.jpg (Napkin AI / CapCut style): Bold gold index + HUGE white title + glowing white squircle logo!
    const ic = logoUri(b.logo);
    JOBS.push({
      id: `${b.id}_ring`, w: 1480, h: 340,
      html: `<div style="width:1480px;height:340px;display:flex;align-items:center;justify-content:center;gap:42px;">
        <div style="display:flex;flex-direction:column;align-items:flex-end;">
          <div style="font-family:'AdorNoirrit',sans-serif;font-size:50px;font-weight:800;color:${GOLD};line-height:1.2;margin-bottom:8px;">${esc(b.num)}</div>
          <div style="font-family:'AdorNoirrit','Poppins',sans-serif;font-size:94px;font-weight:800;color:${WHITE};line-height:1.18;">${mixText(b.title)}</div>
        </div>
        <div style="width:210px;height:210px;border-radius:42px;background:#FFFFFF;border:6px solid ${GOLD};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          ${ic ? `<img src="${ic}" style="width:124px;height:124px;object-fit:contain;display:block;"/>` : ''}
        </div>
      </div>`
    });
  }
  else if (b.arch === 'gold_logos') {
    JOBS.push({
      id: `${b.id}_txt`, w: 860, h: 360,
      html: buildKineticTextHtml(b.lead, b.w1, b.w2, b.hl, 860, 80)
    });
    b.logos.forEach((lk, idx) => {
      const ic = logoUri(lk);
      const label = lk === 'claude' ? 'Claude AI' : (lk === 'anthropic' ? 'Anthropic' : 'ChatGPT');
      JOBS.push({
        id: `${b.id}_l${idx}`, w: 220, h: 270,
        html: `<div style="width:220px;height:270px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;">
          <div style="width:186px;height:186px;border-radius:38px;background:#FFFFFF;border:4px solid ${GOLD};display:flex;align-items:center;justify-content:center;">
            ${ic ? `<img src="${ic}" style="width:110px;height:110px;object-fit:contain;display:block;"/>` : ''}
          </div>
          <div style="font-family:'Poppins',sans-serif;font-size:28px;font-weight:800;color:${WHITE};">${label}</div>
        </div>`
      });
    });
  }
  else if (b.arch === 'gold_spotlight') {
    // Exact g8_spotlight.jpg (25 | 26 | 27 with crown & golden spotlight cones!)
    JOBS.push({
      id: `${b.id}_txt`, w: 720, h: 360,
      html: buildKineticTextHtml(b.lead, b.w1, b.w2, b.hl, 720, 88)
    });
    b.cards.forEach((c, idx) => {
      JOBS.push({
        id: `${b.id}_c${idx}`, w: 266, h: 380,
        html: `<div style="width:266px;height:380px;border-radius:22px;background:#16171C;border:3px solid ${GOLD};padding:26px 20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;text-align:center;">
          <div style="font-family:'AdorNoirrit',sans-serif;font-size:108px;font-weight:800;color:${GOLD};line-height:1;">${esc(c.num)}</div>
          <div style="font-family:'AdorNoirrit',sans-serif;font-size:32px;font-weight:700;color:${WHITE};line-height:1.38;">${esc(c.sub)}</div>
        </div>`
      });
    });
  }
  else if (b.arch === 'broll_vid' || b.arch === 'broll_photo') {
    // PERMANENT STANDARD (References/Facebook.mp4): Centered bold Lipighor + Poppins over full-frame dark veil!
    const totalLen = (b.w1 + ' ' + b.w2).length;
    const fsz = totalLen > 28 ? 64 : (totalLen > 21 ? 72 : 80);
    const w2Html = b.hl === 'red'
      ? `<span style="display:inline-block;background:${RED};color:${WHITE};padding:4px 26px 8px 26px;border-radius:6px;transform:rotate(-1.6deg);margin-left:10px;">${mixText(b.w2)}</span>`
      : `<span style="display:inline-block;background:${GOLD};color:#0D0E11;padding:4px 26px 8px 26px;border-radius:8px;margin-left:10px;">${mixText(b.w2)}</span>`;
    JOBS.push({
      id: `${b.id}_cap`, w: 1760, h: 420,
      html: `<div style="width:1760px;height:420px;padding:16px 32px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:22px;">
        <div style="display:inline-flex;align-items:center;background:rgba(13,14,17,0.82);border:1.5px solid rgba(244,196,48,0.55);border-radius:8px;padding:8px 28px;">
          <span style="font-family:'CharuLead','AdorNoirrit',sans-serif;font-size:36px;font-weight:400;color:${GOLD};line-height:1.25;">${mixText(b.lead)}</span>
        </div>
        <div style="font-family:'AdorNoirrit','Poppins',sans-serif;font-size:${fsz}px;font-weight:800;color:${WHITE};line-height:1.36;max-width:1660px;">
          <span>${mixText(b.w1)}</span>${w2Html}
        </div>
      </div>`
    });
  }
  else if (b.arch === 'live_web') {
    JOBS.push({
      id: `${b.id}_hdr`, w: 1520, h: 112,
      html: `<div style="width:1520px;height:112px;display:flex;align-items:center;justify-content:space-between;gap:24px;">
        <div style="display:flex;flex-direction:column;gap:2px;">
          <div style="font-family:'CharuLead','AdorNoirrit',sans-serif;font-size:30px;color:${GOLD};">${mixText(b.lead)}</div>
          <div style="font-family:'AdorNoirrit','Poppins',sans-serif;font-size:40px;font-weight:800;color:${WHITE};line-height:1.25;">${mixText(b.title)}</div>
        </div>
        <div style="background:${RED};color:#FFFFFF;font-family:'Poppins',sans-serif;font-size:20px;font-weight:900;padding:8px 18px;border-radius:6px;white-space:nowrap;">LIVE SOURCE</div>
      </div>`
    });
    JOBS.push({
      id: `${b.id}_bar`, w: 1520, h: 48,
      html: `<div style="width:1520px;height:48px;background:#1A1C24;display:flex;align-items:center;padding:0 18px;gap:10px;border-bottom:2px solid ${GOLD};">
        <span style="width:12px;height:12px;border-radius:50%;background:${RED};"></span>
        <span style="width:12px;height:12px;border-radius:50%;background:${GOLD};"></span>
        <span style="width:12px;height:12px;border-radius:50%;background:${GREEN};"></span>
        <div style="margin-left:14px;background:#0F1015;border-radius:6px;padding:4px 16px;font-family:'Poppins',sans-serif;font-size:18px;font-weight:700;color:#D4D8E2;flex:1;overflow:hidden;white-space:nowrap;">${esc(b.url)}</div>
      </div>`
    });
  }
  else if (b.arch === 'host_intro') {
    JOBS.push({
      id: `${b.id}_hdr`, w: 960, h: 280,
      html: `<div style="width:960px;height:280px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;">
        <div style="font-family:'CharuLead','AdorNoirrit',sans-serif;font-size:42px;color:${GOLD};margin-bottom:8px;">${esc(b.greeting)}</div>
        <div style="font-family:'AdorNoirrit',sans-serif;font-size:88px;font-weight:800;color:${WHITE};line-height:1.20;margin-bottom:10px;">
          <span style="font-family:'CharuLead',sans-serif;font-size:52px;font-weight:400;color:${LEAD};">${esc(b.lead)} </span><span style="color:${GOLD};">${esc(b.name)}</span>
        </div>
        <div style="font-family:'Poppins',sans-serif;font-size:24px;font-weight:700;color:#9CA3AF;">${esc(b.role)}</div>
      </div>`
    });
    b.bios.forEach((bio, idx) => {
      JOBS.push({
        id: `${b.id}_bio${idx}`, w: 920, h: 78,
        html: `<div style="width:920px;height:78px;display:flex;align-items:center;gap:18px;">
          <span style="width:14px;height:14px;border-radius:4px;background:${GOLD};flex-shrink:0;"></span>
          <span style="font-family:'AdorNoirrit','Poppins',sans-serif;font-size:40px;font-weight:700;color:${WHITE};">${mixText(bio.text)}</span>
        </div>`
      });
    });
    JOBS.push({
      id: `${b.id}_cta`, w: 780, h: 82,
      html: `<div style="height:82px;display:inline-flex;align-items:center;gap:14px;background:${GOLD};color:#111216;padding:0 34px;border-radius:12px;font-family:'AdorNoirrit','Poppins',sans-serif;font-size:32px;font-weight:800;white-space:nowrap;">
        <span style="width:12px;height:12px;border-radius:50%;background:${RED};flex-shrink:0;"></span>
        <span>${mixText(b.cta_text)}</span>
      </div>`
    });
  }
  else if (b.arch === 'gold_outro') {
    JOBS.push({
      id: `${b.id}_out`, w: 1520, h: 560,
      html: `<div style="width:1520px;height:560px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:24px;">
        <div style="font-family:'CharuLead','AdorNoirrit',sans-serif;font-size:46px;color:${LEAD};">${mixText(b.lead)}</div>
        <div style="font-family:'AdorNoirrit','Poppins',sans-serif;font-size:84px;font-weight:800;color:${WHITE};line-height:1.28;">
          ${mixText(b.w1)}<br><span style="display:inline-block;background:${RED};color:${WHITE};padding:4px 26px;transform:rotate(-1.8deg);margin-top:8px;">${mixText(b.w2)}</span>
        </div>
        <div style="font-family:'AdorNoirrit',sans-serif;font-size:36px;font-weight:700;color:${GOLD};margin-top:8px;">${esc(b.poll_q)}</div>
        <div style="background:${GOLD};color:#111216;padding:14px 36px;border-radius:12px;font-family:'AdorNoirrit','Poppins',sans-serif;font-size:30px;font-weight:800;white-space:nowrap;">${mixText(b.cta)}</div>
      </div>`
    });
  }
}

console.log(`Rendering ${JOBS.length} V9 Gold Kinetic sprites (Base64 Lipighor AdorNoirritVR + CharuChandan + Poppins)...`);

// MANDATORY BASE64 EMBEDDED FONTS (GUARANTEES 0% SILENT NIRMALA UI FALLBACK!)
const FONT_CSS = `
@font-face { font-family:'AdorNoirrit'; src:url('${fontUri('Lipighor_AdorNoirritVR.woff2')}'); font-weight:100 900; }
@font-face { font-family:'CharuLead';   src:url('${fontUri('CharuChandan-Regular.ttf')}'); font-weight:100 900; }
@font-face { font-family:'Poppins';     src:url('${fontUri('Poppins-Bold.ttf')}'); font-weight:600 700; }
@font-face { font-family:'Poppins';     src:url('${fontUri('Poppins-Black.ttf')}'); font-weight:800 900; }
`;

const SHELL_HTML = `<!doctype html><html><head><meta charset="utf-8"><style>
${FONT_CSS}
* { box-sizing:border-box; margin:0; padding:0; letter-spacing:0 !important; box-shadow:none !important; text-shadow:none !important; }
html, body { background:transparent !important; overflow:hidden; font-family:'AdorNoirrit','Poppins',sans-serif; -webkit-font-smoothing:antialiased; }
#stage { position:relative; display:inline-block; }
</style></head><body><div id="stage"></div></body></html>`;

const port = 9461;
const chrome = spawn(CHROME_EXE, [
  `--remote-debugging-port=${port}`, '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars', 'about:blank'
], { stdio: 'ignore' });

async function waitChrome() {
  for (let i = 0; i < 40; i++) {
    try {
      const a = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const p = a.find(x => x.type === 'page');
      if (p?.webSocketDebuggerUrl) return p.webSocketDebuggerUrl;
    } catch {}
    await new Promise(r => setTimeout(r, 150));
  }
  throw new Error('chrome fail');
}

function makeCDP(wsUrl) {
  return new Promise((res, rej) => {
    const ws = new WebSocket(wsUrl);
    let id = 1; const m = new Map();
    ws.on('open', () => res({ ws, send: (method, params={}) => new Promise((a,b)=>{ const k=id++; m.set(k,{a,b}); ws.send(JSON.stringify({id:k,method,params})); }) }));
    ws.on('message', msg => { const d = JSON.parse(msg); if (d.id && m.has(d.id)) { const {a,b}=m.get(d.id); m.delete(d.id); d.error?b(new Error(d.error.message)):a(d.result); } });
    ws.on('error', rej);
  });
}

(async () => {
  try {
    const { ws, send } = await makeCDP(await waitChrome());
    await send('Page.enable');
    await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
    const ft = await send('Page.getFrameTree');
    await send('Page.setDocumentContent', { frameId: ft.frameTree.frame.id, html: SHELL_HTML });

    // Force-load and ASSERT every Base64 font loaded (ZERO Nirmala fallback!)
    const fcheck = await send('Runtime.evaluate', {
      expression: `(async () => {
        await Promise.all(Array.from(document.fonts).map(f => f.load()));
        await document.fonts.ready;
        const arr = Array.from(document.fonts).map(f => f.family + ':' + f.status);
        return arr;
      })()`,
      awaitPromise: true, returnByValue: true
    });
    const flist = fcheck?.result?.value || [];
    console.log('BASE64 FONTS VERIFIED:', flist.join(' | '));
    if (flist.some(x => !x.includes('loaded')) || flist.length < 4) {
      throw new Error('FONT LOAD FAILED: ' + JSON.stringify(flist));
    }

    let done = 0;
    const overflows = [];
    for (const j of JOBS) {
      await send('Emulation.setDeviceMetricsOverride', { width: j.w, height: j.h, deviceScaleFactor: 1, mobile: false });
      const ev = await send('Runtime.evaluate', {
        expression: `(async () => {
          const st = document.getElementById('stage');
          st.style.width = '${j.w}px'; st.style.height = '${j.h}px';
          st.innerHTML = ${JSON.stringify(j.html)};
          await Promise.all(Array.from(st.querySelectorAll('img')).map(im => im.complete ? 1 : new Promise(r => { im.onload = r; im.onerror = r; })));
          const ch = st.firstElementChild;
          return { ovH: Math.max(st.scrollHeight - ${j.h}, ch ? ch.scrollHeight - ch.clientHeight : 0),
                   ovW: Math.max(st.scrollWidth  - ${j.w}, ch ? ch.scrollWidth  - ch.clientWidth  : 0) };
        })()`,
        awaitPromise: true, returnByValue: true
      });
      const ov = ev?.result?.value || { ovH: 0, ovW: 0 };
      if (ov.ovH > 4 || ov.ovW > 4) overflows.push(`${j.id} (ovH=${ov.ovH}, ovW=${ov.ovW})`);
      const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: j.w, height: j.h, scale: 1 }, omitBackground: true });
      fs.writeFileSync(path.join(SPRITE_DIR, `${j.id}.png`), Buffer.from(shot.data, 'base64'));
      done++;
      if (done % 40 === 0 || done === JOBS.length) console.log(`  V9 Sprites: ${done}/${JOBS.length}`);
    }
    ws.close();
    console.log(`ALL V9 GOLD KINETIC SPRITES DONE! Overflows: ${overflows.length}`);
    if (overflows.length) console.log('OVERFLOWS:\n  ' + overflows.join('\n  '));
  } finally {
    chrome.kill();
  }
})();
