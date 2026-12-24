import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const WebSocket = require('c:/Users/user/Desktop/videos/tools/remotion/node_modules/ws');

const CHROME_EXE = 'c:/Users/user/Desktop/videos/tools/remotion/node_modules/.remotion/chrome-headless-shell/158.0.8127.2-remotion-v3/win64/chrome-headless-shell-win64/chrome-headless-shell.exe';
const OUT_DIR    = 'C:/Users/user/.gemini/antigravity/brain/1eef391f-12b8-4616-a8ec-f72fc57df3d0/scratch/v9_gold/media/websites';

// Delete wrong/blocked earlier captures
for (const bad of ['web_dailystar.png','tall_dailystar.png','web_interpol_bd.png','tall_interpol_bd.png']) {
  const p = path.join(OUT_DIR, bad);
  if (fs.existsSync(p)) fs.unlinkSync(p);
}

const TARGETS = [
  { id: 'bdnews24',          url: 'https://bdnews24.com/bangladesh/7dp2z8rdtl' },
  { id: 'tbsnews',           url: 'https://www.tbsnews.net/bangladesh/barishal-university-student-arrested-planning-bomb-attack-du-using-ai-chatbot-1629126' },
  { id: 'dailystar',         url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQERbYt094hgnbu3haJY8FUocYaMOboxLBrZkoKrJCc-81uYgscarINc1dDo13rYkgcMWCrC7ajnvnnCJp9KgnzaVTDwGqhpmgLpoJCW00IzHuMdEmuReU_5m_tJEOyaz6bG_ehTKP1xkk2eU7jc4idz5RVDpZZ5oq6d6Luf6221tBnN9fOVA2CkgSzyW8r79UqOh_z7qo58xFIAefg=' },
  { id: 'newagebd',          url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGmwQdW4PRZdv57YJcs3bRmQAqTPd0PDj-NcQPUqXUa2N2iW8HFOtq_dyuQ0LSHMfcxGxw6Tb-IAsr2xxbenM60oq9tIPP5YW27uOQNmIori-aWbJgpX0cE4d4bb0eU6vJtgP-P9e0LO06gRcIefLeZ5pVYwMQmVlLX1AgkxhFfVAFYmxycgqXCcaYObphqp0hNDh4GoY9qBsqJPuSYAT6zRboooLljamTEMA==' },
  { id: 'anthropic_privacy', url: 'https://www.anthropic.com/legal/privacy', topScroll: 0 },
  { id: 'sfstandard',        url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQFzhOAAjCw9-rC_0K5854zVlaStEViDkKahE-rltesR48vFlQREpQv50y78CZujOMX2nlIv_SZwYdc4ldSTYel_0Aa_Zg4YH9ckLm-hPTIgtLNX48IoPEhfb9dQs7lu-E0FiHyJs1b_DziVVcz_8akuOQOvUcfA7wROAlNCqhWP' },
  { id: 'ksat_sanantonio',   url: 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQF4G-ILv6sFHQeq5gfM7GuprBdu0puqPL3wMw4XrKBShjYkzMMkhGPTz07S7eUTmlq7tozVHTAtiDxYZm66kDg6Kjtr3POSi56Rvvq0rL3t0LA2lNo_4n94LklUwSlqAg2mrBAF3_0QqcWRshCCM3zPssxIyBKlv66lYWuBmZPwylur_MImO9iY6emmsQpypNhT8ED7nSlRmlZwT_rDZrTFtH5uxaIQEatkaOcPbpzLtIN3iRLD5j0GSPDx9652ogW7' },
];

const port = 9446;
const chrome = spawn(CHROME_EXE, [
  `--remote-debugging-port=${port}`, '--headless=new', '--disable-gpu', '--no-sandbox',
  '--hide-scrollbars', '--window-size=1440,900',
  '--user-agent=Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  'about:blank'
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
    await send('Network.enable');
    // Block ad networks cleanly at network level so real news sites look crisp & ad-free!
    await send('Network.setBlockedURLs', {
      urls: ['*doubleclick.net*','*googlesyndication.com*','*googleadservices.com*','*adservice.google*','*taboola.com*','*outbrain.com*','*mgid.com*','*adnxs.com*','*criteo.com*','*pubmatic.com*','*amazon-adsystem.com*','*ads.*']
    });
    await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

    for (const t of TARGETS) {
      console.log(`Clean LIVE capture: ${t.id}...`);
      try {
        await send('Page.navigate', { url: t.url });
        await new Promise(r => setTimeout(r, 5000));

        const info = await send('Runtime.evaluate', {
          expression: `(() => {
            // Click any modal close button and remove fixed/sticky popup/ad/overlay containers
            document.querySelectorAll('button[aria-label*="close" i], .modal-close, .close-btn, [class*="close" i]').forEach(btn => {
              const r = btn.getBoundingClientRect();
              if (r.width > 8 && r.width < 60 && r.height > 8 && r.height < 60) { try { btn.click(); } catch {} }
            });
            document.querySelectorAll('iframe, ins, [id*="ad-" i], [class*="ad-" i], [id*="banner" i], [class*="popup" i], [class*="modal" i], [class*="overlay" i], [class*="interstitial" i], [id*="cookie" i], [class*="cookie" i], [id*="consent" i], [class*="consent" i], [class*="sticky-bottom" i], [class*="bottom-ad" i]').forEach(el => {
              const st = getComputedStyle(el);
              if (el.tagName === 'IFRAME' || el.tagName === 'INS' || st.position === 'fixed' || st.position === 'sticky' || parseInt(st.zIndex) > 50) {
                el.style.setProperty('display', 'none', 'important');
              }
            });
            // Remove any remaining fixed overlays covering viewport
            document.querySelectorAll('div, section, aside').forEach(el => {
              const st = getComputedStyle(el);
              if (st.position === 'fixed') {
                const r = el.getBoundingClientRect();
                if (r.bottom > 700 || (r.width > 300 && r.height > 200 && parseInt(st.zIndex) >= 10)) {
                  if (!['HEADER','NAV'].includes(el.tagName) && r.top > 80) {
                    el.style.setProperty('display', 'none', 'important');
                  }
                }
              }
            });
            document.body.style.overflow = 'auto';
            window.scrollTo(0, 0);
            return { url: location.href, title: document.title, textLen: (document.body?.innerText || '').length, scrollH: document.documentElement.scrollHeight };
          })()`,
          returnByValue: true
        });
        const meta = info?.result?.value || {};
        console.log(`  URL: ${meta.url} | title="${(meta.title||'').slice(0,70)}" | textLen=${meta.textLen}`);
        const lowT = ((meta.title || '') + ' ' + (meta.url || '')).toLowerCase();
        if (lowT.includes('just a moment') || lowT.includes('access denied') || lowT.includes('attention required') || (meta.textLen || 0) < 300) {
          console.log(`  SKIPPED (blocked/empty): ${t.id}`);
          continue;
        }
        await new Promise(r => setTimeout(r, 600));
        const pngShot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1440, height: 900, scale: 1 } });
        fs.writeFileSync(path.join(OUT_DIR, `web_${t.id}.png`), Buffer.from(pngShot.data, 'base64'));
        const tallH = Math.min(2000, Math.max(1150, meta.scrollH || 1600));
        const tallShot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: 1440, height: tallH, scale: 1 }, captureBeyondViewport: true });
        fs.writeFileSync(path.join(OUT_DIR, `tall_${t.id}.png`), Buffer.from(tallShot.data, 'base64'));
        console.log(`  CLEAN SAVED: ${t.id} (1440x${tallH})`);
      } catch (e) {
        console.log(`  ERR ${t.id}: ${e.message}`);
      }
    }
    ws.close();
  } finally {
    chrome.kill();
  }
})();
