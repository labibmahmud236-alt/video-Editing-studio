"""
Builds a standalone, responsive, high-end Web Audio Soundboard (index.html)
with zero external dependencies and embedded sound catalog data.
"""

import json

with open("sound_effects_catalog.json", "r", encoding="utf-8") as f:
    catalog = json.load(f)

catalog_json_str = json.dumps(catalog, ensure_ascii=False)

html_content = f"""<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>🎙️ AI Sound Effects Studio — 100 SFX Soundboard</title>
  <style>
    :root {{
      --bg-main: #0b0f19;
      --bg-card: rgba(22, 30, 49, 0.75);
      --bg-card-hover: rgba(33, 45, 74, 0.9);
      --accent: #6366f1;
      --accent-glow: rgba(99, 102, 241, 0.35);
      --accent-cyan: #06b6d4;
      --accent-emerald: #10b981;
      --text-primary: #f8fafc;
      --text-secondary: #94a3b8;
      --text-muted: #64748b;
      --border: rgba(255, 255, 255, 0.08);
      --border-active: rgba(99, 102, 241, 0.5);
      --card-radius: 14px;
    }}

    * {{
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }}

    body {{
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background: radial-gradient(circle at 50% 0%, #1e1b4b 0%, var(--bg-main) 60%);
      color: var(--text-primary);
      min-height: 100vh;
      padding-bottom: 120px;
      overflow-x: hidden;
    }}

    /* Header */
    header {{
      padding: 40px 24px 24px;
      text-align: center;
      max-width: 1200px;
      margin: 0 auto;
    }}

    .badge-top {{
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      background: rgba(99, 102, 241, 0.15);
      border: 1px solid var(--accent-glow);
      border-radius: 9999px;
      font-size: 0.82rem;
      font-weight: 600;
      color: #a5b4fc;
      margin-bottom: 16px;
    }}

    h1 {{
      font-size: 2.5rem;
      font-weight: 800;
      letter-spacing: -0.03em;
      background: linear-gradient(135deg, #ffffff 40%, #a5b4fc 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 10px;
    }}

    p.subtitle {{
      color: var(--text-secondary);
      font-size: 1.05rem;
      max-width: 680px;
      margin: 0 auto 28px;
      line-height: 1.6;
    }}

    /* Search & Controls */
    .controls-wrap {{
      max-width: 900px;
      margin: 0 auto 24px;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      justify-content: center;
      align-items: center;
    }}

    .search-box {{
      flex: 1 1 320px;
      position: relative;
    }}

    .search-box input {{
      width: 100%;
      padding: 14px 18px 14px 44px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: rgba(15, 23, 42, 0.8);
      backdrop-filter: blur(12px);
      color: #fff;
      font-size: 0.95rem;
      outline: none;
      transition: all 0.2s ease;
    }}

    .search-box input:focus {{
      border-color: var(--accent);
      box-shadow: 0 0 0 3px var(--accent-glow);
    }}

    .search-icon {{
      position: absolute;
      left: 16px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      pointer-events: none;
    }}

    .btn-action {{
      padding: 13px 20px;
      background: rgba(30, 41, 59, 0.8);
      border: 1px solid var(--border);
      border-radius: 12px;
      color: var(--text-primary);
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      transition: all 0.2s;
    }}

    .btn-action:hover {{
      background: var(--accent);
      border-color: var(--accent);
      color: #fff;
      transform: translateY(-1px);
    }}

    .btn-action.active {{
      background: var(--accent);
      border-color: var(--accent);
    }}

    /* Category Filter Tabs */
    .tabs-wrapper {{
      max-width: 1300px;
      margin: 0 auto 32px;
      padding: 0 20px;
      overflow-x: auto;
      scrollbar-width: thin;
      scrollbar-color: var(--accent) transparent;
    }}

    .tabs {{
      display: flex;
      gap: 8px;
      padding-bottom: 8px;
      white-space: nowrap;
    }}

    .tab-btn {{
      padding: 9px 16px;
      background: rgba(15, 23, 42, 0.7);
      border: 1px solid var(--border);
      border-radius: 10px;
      color: var(--text-secondary);
      font-size: 0.86rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      gap: 6px;
    }}

    .tab-btn:hover {{
      color: #fff;
      background: rgba(30, 41, 59, 0.9);
      border-color: rgba(255, 255, 255, 0.15);
    }}

    .tab-btn.active {{
      background: linear-gradient(135deg, var(--accent) 0%, #4f46e5 100%);
      color: #fff;
      border-color: transparent;
      box-shadow: 0 4px 14px var(--accent-glow);
    }}

    .tab-count {{
      background: rgba(0, 0, 0, 0.25);
      padding: 2px 7px;
      border-radius: 9999px;
      font-size: 0.75rem;
    }}

    /* Grid of Sound Cards */
    .grid-container {{
      max-width: 1300px;
      margin: 0 auto;
      padding: 0 20px;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
      gap: 16px;
    }}

    .sfx-card {{
      background: var(--bg-card);
      backdrop-filter: blur(10px);
      border: 1px solid var(--border);
      border-radius: var(--card-radius);
      padding: 18px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;
    }}

    .sfx-card:hover {{
      transform: translateY(-3px);
      background: var(--bg-card-hover);
      border-color: var(--border-active);
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5), 0 0 15px var(--accent-glow);
    }}

    .sfx-card.playing {{
      border-color: var(--accent-cyan);
      box-shadow: 0 0 20px rgba(6, 182, 212, 0.4);
    }}

    .card-top {{
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }}

    .card-badge {{
      font-size: 0.74rem;
      font-weight: 700;
      color: #818cf8;
      background: rgba(99, 102, 241, 0.12);
      padding: 3px 8px;
      border-radius: 6px;
      letter-spacing: 0.05em;
    }}

    .card-duration {{
      font-size: 0.76rem;
      font-weight: 600;
      color: var(--text-muted);
      background: rgba(255, 255, 255, 0.04);
      padding: 3px 8px;
      border-radius: 6px;
    }}

    .card-title {{
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 1.05rem;
      font-weight: 700;
      color: #fff;
      margin-bottom: 6px;
      word-break: break-word;
    }}

    .card-bn {{
      font-size: 0.88rem;
      color: #cbd5e1;
      margin-bottom: 8px;
      line-height: 1.4;
    }}

    .card-desc {{
      font-size: 0.8rem;
      color: var(--text-muted);
      margin-bottom: 16px;
      line-height: 1.45;
      flex-grow: 1;
    }}

    .card-actions {{
      display: flex;
      align-items: center;
      gap: 8px;
      padding-top: 12px;
      border-top: 1px solid rgba(255, 255, 255, 0.05);
    }}

    .play-btn {{
      flex: 1;
      padding: 10px 14px;
      background: linear-gradient(135deg, var(--accent) 0%, #4338ca 100%);
      border: none;
      border-radius: 10px;
      color: #fff;
      font-size: 0.88rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      transition: all 0.18s;
    }}

    .play-btn:hover {{
      filter: brightness(1.15);
      box-shadow: 0 4px 12px var(--accent-glow);
    }}

    .play-btn.is-playing {{
      background: linear-gradient(135deg, var(--accent-cyan) 0%, #0891b2 100%);
    }}

    .btn-icon-sm {{
      width: 38px;
      height: 38px;
      border-radius: 10px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid var(--border);
      color: var(--text-secondary);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.18s;
      text-decoration: none;
    }}

    .btn-icon-sm:hover {{
      background: rgba(255, 255, 255, 0.15);
      color: #fff;
      border-color: rgba(255, 255, 255, 0.2);
    }}

    /* Global Bottom Player Bar */
    .player-bar {{
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      height: 82px;
      background: rgba(11, 15, 25, 0.92);
      backdrop-filter: blur(20px);
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 28px;
      z-index: 100;
      box-shadow: 0 -10px 30px rgba(0, 0, 0, 0.6);
    }}

    .player-left {{
      display: flex;
      align-items: center;
      gap: 16px;
      min-width: 250px;
    }}

    .player-disc {{
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: linear-gradient(135deg, #4f46e5, #06b6d4);
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 1.3rem;
      box-shadow: 0 4px 14px rgba(99, 102, 241, 0.4);
    }}

    .player-info {{
      display: flex;
      flex-direction: column;
    }}

    .player-track-name {{
      font-family: ui-monospace, monospace;
      font-size: 0.95rem;
      font-weight: 700;
      color: #fff;
    }}

    .player-track-cat {{
      font-size: 0.78rem;
      color: var(--text-muted);
    }}

    .player-center {{
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      flex: 1;
      max-width: 520px;
    }}

    .player-buttons {{
      display: flex;
      align-items: center;
      gap: 14px;
    }}

    .btn-round {{
      width: 42px;
      height: 42px;
      border-radius: 50%;
      background: var(--accent);
      border: none;
      color: #fff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 1.1rem;
      transition: all 0.2s;
    }}

    .btn-round:hover {{
      transform: scale(1.08);
      box-shadow: 0 0 16px var(--accent-glow);
    }}

    .btn-ghost {{
      background: none;
      border: none;
      color: var(--text-secondary);
      cursor: pointer;
      font-size: 1.1rem;
      padding: 6px;
      transition: color 0.2s;
    }}

    .btn-ghost:hover {{
      color: #fff;
    }}

    .progress-bar-wrap {{
      width: 100%;
      display: flex;
      align-items: center;
      gap: 10px;
    }}

    .time-lbl {{
      font-size: 0.72rem;
      color: var(--text-muted);
      font-family: ui-monospace, monospace;
      min-width: 38px;
    }}

    .progress-track {{
      flex: 1;
      height: 5px;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 9999px;
      position: relative;
      cursor: pointer;
      overflow: hidden;
    }}

    .progress-fill {{
      height: 100%;
      width: 0%;
      background: linear-gradient(90deg, var(--accent) 0%, var(--accent-cyan) 100%);
      border-radius: 9999px;
      transition: width 0.05s linear;
    }}

    .player-right {{
      display: flex;
      align-items: center;
      gap: 14px;
      min-width: 200px;
      justify-content: flex-end;
    }}

    .vol-icon {{
      color: var(--text-muted);
      font-size: 1rem;
    }}

    .vol-slider {{
      -webkit-appearance: none;
      width: 90px;
      height: 4px;
      border-radius: 2px;
      background: rgba(255, 255, 255, 0.15);
      outline: none;
    }}

    .vol-slider::-webkit-slider-thumb {{
      -webkit-appearance: none;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #fff;
      cursor: pointer;
    }}

    /* Toast Notification */
    .toast {{
      position: fixed;
      top: 24px;
      right: 24px;
      background: #1e293b;
      color: #fff;
      padding: 12px 20px;
      border-radius: 10px;
      border: 1px solid var(--accent);
      box-shadow: 0 10px 25px rgba(0,0,0,0.5);
      font-size: 0.88rem;
      font-weight: 500;
      opacity: 0;
      transform: translateY(-10px);
      transition: all 0.25s ease;
      pointer-events: none;
      z-index: 200;
    }}

    .toast.show {{
      opacity: 1;
      transform: translateY(0);
    }}

    /* Empty state */
    .no-results {{
      text-align: center;
      padding: 60px 20px;
      grid-column: 1 / -1;
      color: var(--text-muted);
    }}

    @media (max-width: 768px) {{
      h1 {{ font-size: 1.8rem; }}
      .player-bar {{ padding: 0 16px; height: 72px; }}
      .player-right {{ display: none; }}
      .player-left {{ min-width: 160px; }}
    }}
  </style>
</head>
<body>

  <!-- Toast -->
  <div id="toast" class="toast">Prompt copied to clipboard!</div>

  <!-- Header -->
  <header>
    <div class="badge-top">
      <span>✨</span>
      <span>100 Broadcast-Ready Sound Effects</span>
    </div>
    <h1>AI Generated Sound Effects Studio</h1>
    <p class="subtitle">
      সফটওয়্যার UI, ভিডিও এডিটিং, মোশন গ্রাফিক্স ও গেম অডিওর জন্য ১০০টি উচ্চমানের সাউন্ড এফেক্ট। লাইভ শুনুন, WAV ডাউনলোড করুন অথবা AI প্রম্পট কপি করুন।
    </p>

    <!-- Controls -->
    <div class="controls-wrap">
      <div class="search-box">
        <span class="search-icon">🔍</span>
        <input type="text" id="searchInput" placeholder="খুঁজুন... (e.g. whoosh, pop, ding, ক্লিক, ট্রানজিশন)">
      </div>
      <button class="btn-action" id="autoplayBtn" title="Play sounds continuously">
        <span id="autoplayIcon">▶️</span>
        <span id="autoplayText">Play All</span>
      </button>
      <a href="AI_SFX_PROMPT_SHEET.md" class="btn-action" target="_blank" title="View Full AI Prompts">
        <span>📋</span>
        <span>AI Prompt Sheet</span>
      </a>
    </div>
  </header>

  <!-- Category Filter Tabs -->
  <div class="tabs-wrapper">
    <div class="tabs" id="tabsContainer">
      <button class="tab-btn active" data-cat="all">
        <span>All Sounds</span>
        <span class="tab-count">100</span>
      </button>
      <button class="tab-btn" data-cat="1">
        <span>A. Whoosh ও Swipe</span>
        <span class="tab-count">12</span>
      </button>
      <button class="tab-btn" data-cat="2">
        <span>B. Transition</span>
        <span class="tab-count">10</span>
      </button>
      <button class="tab-btn" data-cat="3">
        <span>C. UI ক্লিক ও পপ</span>
        <span class="tab-count">14</span>
      </button>
      <button class="tab-btn" data-cat="4">
        <span>D. টেক্সট ও টাইটেল</span>
        <span class="tab-count">10</span>
      </button>
      <button class="tab-btn" data-cat="5">
        <span>E. ইমপ্যাক্ট ও হিট</span>
        <span class="tab-count">10</span>
      </button>
      <button class="tab-btn" data-cat="6">
        <span>F. অবজেক্ট আসা-যাওয়া</span>
        <span class="tab-count">10</span>
      </button>
      <button class="tab-btn" data-cat="7">
        <span>G. সাকসেস ও নোটিফিকেশন</span>
        <span class="tab-count">8</span>
      </button>
      <button class="tab-btn" data-cat="8">
        <span>H. রাইজার ও টেনশন</span>
        <span class="tab-count">8</span>
      </button>
      <button class="tab-btn" data-cat="9">
        <span>I. ডেটা ও চার্ট</span>
        <span class="tab-count">8</span>
      </button>
      <button class="tab-btn" data-cat="10">
        <span>J. জাদু, আইডিয়া ও টেক</span>
        <span class="tab-count">6</span>
      </button>
      <button class="tab-btn" data-cat="11">
        <span>K. স্টোরি ও আউট্রো</span>
        <span class="tab-count">4</span>
      </button>
    </div>
  </div>

  <!-- Sound Cards Grid -->
  <main class="grid-container" id="cardsGrid">
    <!-- Populated by JS -->
  </main>

  <!-- Persistent Bottom Player Bar -->
  <div class="player-bar">
    <div class="player-left">
      <div class="player-disc" id="playerDisc">🎵</div>
      <div class="player-info">
        <div class="player-track-name" id="barTrackName">Select a sound effect</div>
        <div class="player-track-cat" id="barTrackCat">Ready to play</div>
      </div>
    </div>

    <div class="player-center">
      <div class="player-buttons">
        <button class="btn-ghost" id="prevBtn" title="Previous sound">⏮</button>
        <button class="btn-round" id="mainPlayBtn" title="Play / Pause">▶</button>
        <button class="btn-ghost" id="nextBtn" title="Next sound">⏭</button>
      </div>
      <div class="progress-bar-wrap">
        <span class="time-lbl" id="curTime">0:00</span>
        <div class="progress-track" id="progressTrack">
          <div class="progress-fill" id="progressFill"></div>
        </div>
        <span class="time-lbl" id="totalTime">0:00</span>
      </div>
    </div>

    <div class="player-right">
      <span class="vol-icon">🔊</span>
      <input type="range" class="vol-slider" id="volSlider" min="0" max="1" step="0.05" value="0.9">
    </div>
  </div>

  <!-- Embedded Data & Player Script -->
  <script>
    const CATALOG = {catalog_json_str};

    let currentTrackIndex = -1;
    let isPlaying = false;
    let isAutoplayActive = false;
    let currentCategoryFilter = 'all';
    let searchQuery = '';
    const audioPlayer = new Audio();
    audioPlayer.volume = 0.9;

    const cardsGrid = document.getElementById('cardsGrid');
    const searchInput = document.getElementById('searchInput');
    const tabsContainer = document.getElementById('tabsContainer');
    const toast = document.getElementById('toast');
    
    // Player bar elements
    const barTrackName = document.getElementById('barTrackName');
    const barTrackCat = document.getElementById('barTrackCat');
    const mainPlayBtn = document.getElementById('mainPlayBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const progressTrack = document.getElementById('progressTrack');
    const progressFill = document.getElementById('progressFill');
    const curTimeLbl = document.getElementById('curTime');
    const totalTimeLbl = document.getElementById('totalTime');
    const volSlider = document.getElementById('volSlider');
    const autoplayBtn = document.getElementById('autoplayBtn');
    const autoplayIcon = document.getElementById('autoplayIcon');
    const autoplayText = document.getElementById('autoplayText');

    function showToast(msg) {{
      toast.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2200);
    }}

    function copyToClipboard(text, msg) {{
      navigator.clipboard.writeText(text).then(() => {{
        showToast(msg || 'Copied to clipboard!');
      }}).catch(err => {{
        showToast('Copy failed');
      }});
    }}

    function renderCards() {{
      cardsGrid.innerHTML = '';
      const q = searchQuery.toLowerCase().trim();

      const filtered = CATALOG.filter(item => {{
        const matchesCat = currentCategoryFilter === 'all' || String(item.category_num) === String(currentCategoryFilter);
        const matchesQuery = !q || 
          item.id.toLowerCase().includes(q) ||
          item.desc_en.toLowerCase().includes(q) ||
          item.desc_bn.toLowerCase().includes(q) ||
          item.tags.some(t => t.toLowerCase().includes(q));
        return matchesCat && matchesQuery;
      }});

      if (filtered.length === 0) {{
        cardsGrid.innerHTML = `
          <div class="no-results">
            <h3>কোন সাউন্ড পাওয়া যায়নি</h3>
            <p>অন্য কোনো নাম বা ফিল্টার দিয়ে চেষ্টা করুন।</p>
          </div>
        `;
        return;
      }}

      filtered.forEach(item => {{
        const card = document.createElement('div');
        card.className = 'sfx-card';
        card.id = `card-${{item.index}}`;
        if (currentTrackIndex === item.index - 1 && isPlaying) {{
          card.classList.add('playing');
        }}

        card.innerHTML = `
          <div>
            <div class="card-top">
              <span class="card-badge">#${{String(item.index).padStart(2, '0')}} · ${{item.category_code}}</span>
              <span class="card-duration">⏱ ${{item.duration_str}}</span>
            </div>
            <div class="card-title">${{item.id}}</div>
            <div class="card-bn">${{item.desc_bn}}</div>
            <div class="card-desc">${{item.desc_en}}</div>
          </div>
          <div class="card-actions">
            <button class="play-btn" onclick="playTrackByIndex(${{item.index - 1}})">
              <span class="play-icon">${{currentTrackIndex === item.index - 1 && isPlaying ? '⏸' : '▶'}}</span>
              <span>Play</span>
            </button>
            <button class="btn-icon-sm" title="Copy AI Prompt" onclick="copyToClipboard('${{item.ai_prompt.replace(/'/g, "\\\\'") }}', 'AI Prompt Copied!')">
              📋
            </button>
            <a class="btn-icon-sm" href="${{item.rel_path}}" download="${{item.filename}}" title="Download WAV">
              💾
            </a>
          </div>
        `;
        cardsGrid.appendChild(card);
      }});
    }}

    function playTrackByIndex(idx) {{
      if (idx < 0 || idx >= CATALOG.length) return;

      if (currentTrackIndex === idx) {{
        if (isPlaying) {{
          audioPlayer.pause();
          isPlaying = false;
        }} else {{
          audioPlayer.play();
          isPlaying = true;
        }}
      }} else {{
        currentTrackIndex = idx;
        const item = CATALOG[idx];
        audioPlayer.src = item.rel_path;
        audioPlayer.play().catch(e => console.warn(e));
        isPlaying = true;
      }}

      updatePlayerUI();
      renderCards();
    }}

    function updatePlayerUI() {{
      if (currentTrackIndex >= 0 && currentTrackIndex < CATALOG.length) {{
        const item = CATALOG[currentTrackIndex];
        barTrackName.textContent = `${{String(item.index).padStart(2, '0')}}. ${{item.id}}`;
        barTrackCat.textContent = `${{item.category_title_bn}} (${{item.duration_str}})`;
        mainPlayBtn.textContent = isPlaying ? '⏸' : '▶';
      }} else {{
        barTrackName.textContent = 'Select a sound effect';
        barTrackCat.textContent = 'Ready to play';
        mainPlayBtn.textContent = '▶';
      }}
    }}

    // Audio Player Events
    audioPlayer.addEventListener('timeupdate', () => {{
      if (audioPlayer.duration) {{
        const pct = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressFill.style.width = pct + '%';
        curTimeLbl.textContent = formatTime(audioPlayer.currentTime);
        totalTimeLbl.textContent = formatTime(audioPlayer.duration);
      }}
    }});

    audioPlayer.addEventListener('ended', () => {{
      isPlaying = false;
      progressFill.style.width = '0%';
      updatePlayerUI();
      renderCards();

      if (isAutoplayActive) {{
        if (currentTrackIndex + 1 < CATALOG.length) {{
          setTimeout(() => {{
            playTrackByIndex(currentTrackIndex + 1);
          }}, 400);
        }} else {{
          isAutoplayActive = false;
          autoplayBtn.classList.remove('active');
          autoplayIcon.textContent = '▶️';
          autoplayText.textContent = 'Play All';
        }}
      }}
    }});

    audioPlayer.addEventListener('play', () => {{
      isPlaying = true;
      updatePlayerUI();
      renderCards();
    }});

    audioPlayer.addEventListener('pause', () => {{
      isPlaying = false;
      updatePlayerUI();
      renderCards();
    }});

    function formatTime(secs) {{
      if (isNaN(secs)) return '0:00';
      const m = Math.floor(secs / 60);
      const s = Math.floor(secs % 60);
      const ms = Math.floor((secs % 1) * 10);
      return `${{m}}:${{s.toString().padStart(2, '0')}}.${{ms}}`;
    }}

    // UI Click Handlers
    mainPlayBtn.addEventListener('click', () => {{
      if (currentTrackIndex === -1) {{
        playTrackByIndex(0);
      }} else {{
        playTrackByIndex(currentTrackIndex);
      }}
    }});

    prevBtn.addEventListener('click', () => {{
      if (currentTrackIndex > 0) {{
        playTrackByIndex(currentTrackIndex - 1);
      }}
    }});

    nextBtn.addEventListener('click', () => {{
      if (currentTrackIndex + 1 < CATALOG.length) {{
        playTrackByIndex(currentTrackIndex + 1);
      }}
    }});

    progressTrack.addEventListener('click', (e) => {{
      if (audioPlayer.duration) {{
        const rect = progressTrack.getBoundingClientRect();
        const clickPos = (e.clientX - rect.left) / rect.width;
        audioPlayer.currentTime = clickPos * audioPlayer.duration;
      }}
    }});

    volSlider.addEventListener('input', (e) => {{
      audioPlayer.volume = parseFloat(e.target.value);
    }});

    autoplayBtn.addEventListener('click', () => {{
      isAutoplayActive = !isAutoplayActive;
      if (isAutoplayActive) {{
        autoplayBtn.classList.add('active');
        autoplayIcon.textContent = '⏹';
        autoplayText.textContent = 'Stop Autoplay';
        if (!isPlaying) {{
          playTrackByIndex(currentTrackIndex >= 0 ? currentTrackIndex : 0);
        }}
      }} else {{
        autoplayBtn.classList.remove('active');
        autoplayIcon.textContent = '▶️';
        autoplayText.textContent = 'Play All';
      }}
    }});

    searchInput.addEventListener('input', (e) => {{
      searchQuery = e.target.value;
      renderCards();
    }});

    // Tab buttons
    tabsContainer.querySelectorAll('.tab-btn').forEach(btn => {{
      btn.addEventListener('click', () => {{
        tabsContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategoryFilter = btn.dataset.cat;
        renderCards();
      }});
    }});

    // Initialize
    renderCards();
  </script>
</body>
</html>
"""

with open("index.html", "w", encoding="utf-8") as f:
    f.write(html_content)

print("Generated index.html successfully.")
