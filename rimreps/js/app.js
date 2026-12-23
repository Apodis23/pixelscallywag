// RimReps Main Application Controller
(function() {
  const STORE_KEY = 'rimreps_state_v1';
  const defaultState = {
    lang: 'de',
    sound: true,
    vibration: true,
    showLegs: true,
    intensity: 'medium',
    weeklyGoal: 3,
    history: [], // { date, title, minutes, exercises, sets }
    builder: { eq: 'all', duration: 10, focus: 'mix', includeLegs: false }
  };

  let state = loadState();
  let currentTab = 'home';
  let libCat = 'all';
  let libEq = 'all';
  let player = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const p = JSON.parse(raw);
      return Object.assign({}, defaultState, p, {
        builder: Object.assign({}, defaultState.builder, p.builder || {})
      });
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  function t(key) {
    const dict = window.RRI18N[state.lang] || window.RRI18N.de;
    return dict[key] !== undefined ? dict[key] : key;
  }
  function loc(obj) {
    if (!obj) return '';
    return obj[state.lang] || obj.de || obj.en || '';
  }

  function syncAudio() {
    window.RRAudio.setEnabled(state.sound);
    window.RRAudio.setVibration(state.vibration);
    const btn = document.getElementById('btn-sound-quick');
    if (btn) btn.textContent = state.sound ? '🔊' : '🔇';
  }

  function applyStaticI18n() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
  }

  function calcStats() {
    const totalWorkouts = state.history.length;
    const totalMin = state.history.reduce((s, h) => s + (h.minutes || 0), 0);
    // Count sessions in last 7 days
    const now = Date.now();
    const weekAgo = now - 7 * 86400000;
    const weekCount = state.history.filter(h => h.ts >= weekAgo).length;
    // Streak (unique days ending today or yesterday)
    const days = [...new Set(state.history.map(h => new Date(h.ts).toISOString().slice(0, 10)))].sort().reverse();
    let streak = 0;
    if (days.length) {
      const today = new Date().toISOString().slice(0, 10);
      const yest = new Date(now - 86400000).toISOString().slice(0, 10);
      if (days[0] === today || days[0] === yest) {
        streak = 1;
        for (let i = 1; i < days.length; i++) {
          const prev = new Date(days[i - 1]).getTime();
          const cur = new Date(days[i]).getTime();
          if (Math.round((prev - cur) / 86400000) === 1) streak++;
          else break;
        }
      }
    }
    return { totalWorkouts, totalMin, weekCount, streak };
  }

  function estimateMinutes(exCount, rounds) {
    const cfg = window.RRData.INTENSITIES[state.intensity] || window.RRData.INTENSITIES.medium;
    const secs = exCount * (rounds || 1) * (cfg.work + cfg.rest);
    return Math.max(1, Math.round(secs / 60));
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, m => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[m]));
  }

  // ==================== RENDER VIEWS ====================
  function render() {
    applyStaticI18n();
    syncAudio();
    document.querySelectorAll('.tab-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-tab') === currentTab);
    });
    const main = document.getElementById('main-view');
    if (currentTab === 'home') renderHome(main);
    else if (currentTab === 'builder') renderBuilder(main);
    else if (currentTab === 'library') renderLibrary(main);
    else if (currentTab === 'progress') renderProgress(main);
  }

  function renderHome(main) {
    const stats = calcStats();
    const presets = window.RRData.PRESETS.filter(p => state.showLegs || !p.optional);
    const intCfg = window.RRData.INTENSITIES[state.intensity];

    main.innerHTML = `
      <div class="view-inner">
        <section class="hero">
          <span class="hero-badge">${esc(t('hero_badge'))}</span>
          <h2>${esc(t('hero_title'))}</h2>
          <p>${esc(t('hero_sub'))}</p>
          <div class="hero-row">
            <button class="btn" id="hero-builder-btn" type="button">${esc(t('hero_cta'))}</button>
          </div>
        </section>

        <section class="stats-strip">
          <div class="stat-box">
            <div class="stat-val">${stats.weekCount}/${state.weeklyGoal}</div>
            <div class="stat-lbl">${esc(t('week_goal'))}</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${stats.streak} 🔥</div>
            <div class="stat-lbl">${esc(t('streak_days'))}</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${stats.totalWorkouts}</div>
            <div class="stat-lbl">${esc(t('sessions_done'))}</div>
          </div>
        </section>

        <section class="control-strip">
          <div class="ctrl-row">
            <span class="ctrl-title">${esc(t('intensity_label'))}: <small style="color:var(--muted)">${intCfg.work}s / ${intCfg.rest}s</small></span>
            <div class="seg-group" id="home-intensity">
              <button class="seg-btn ${state.intensity==='light'?'active':''}" data-int="light" type="button">${esc(t('int_light'))}</button>
              <button class="seg-btn ${state.intensity==='medium'?'active':''}" data-int="medium" type="button">${esc(t('int_medium'))}</button>
              <button class="seg-btn ${state.intensity==='full'?'active':''}" data-int="full" type="button">${esc(t('int_full'))}</button>
            </div>
          </div>
          <div class="ctrl-row">
            <span class="ctrl-title">🌿 ${esc(t('legs_toggle_label'))}</span>
            <button id="home-legs-toggle" class="toggle-pill ${state.showLegs?'on':''}" type="button">
              <span class="toggle-dot"></span>
              <span>${esc(state.showLegs ? t('legs_toggle_on') : t('legs_toggle_off'))}</span>
            </button>
          </div>
        </section>

        <h3 class="sec-head">${esc(t('presets_title'))}</h3>
        <div class="preset-grid">
          ${presets.map(p => {
            const mins = estimateMinutes(p.exercises.length, p.rounds);
            return `
              <button class="preset-card" data-preset="${p.id}" type="button">
                <span class="preset-ic" style="background:${p.color}">${p.icon}</span>
                <span class="preset-body">
                  <div class="preset-title">${esc(loc(p.title))}</div>
                  <div class="preset-desc">${esc(loc(p.desc))}</div>
                  <div class="preset-meta">
                    <span class="pill">⏱ ~${mins} ${esc(t('min_short'))}</span>
                    <span class="pill">${p.exercises.length * p.rounds} ${esc(t('ex_count'))}</span>
                    ${p.optional ? `<span class="pill pill-opt">${esc(t('optional_badge'))}</span>` : ''}
                  </div>
                </span>
                <span class="preset-go">▶</span>
              </button>
            `;
          }).join('')}
        </div>

        <p class="disclaimer">${esc(t('disclaimer_short'))}</p>
      </div>
    `;

    main.querySelector('#hero-builder-btn').onclick = () => {
      window.RRAudio.tap(); currentTab = 'builder'; render();
    };
    main.querySelectorAll('#home-intensity .seg-btn').forEach(b => {
      b.onclick = () => {
        window.RRAudio.tap();
        state.intensity = b.getAttribute('data-int');
        saveState(); render();
      };
    });
    main.querySelector('#home-legs-toggle').onclick = () => {
      window.RRAudio.tap();
      state.showLegs = !state.showLegs;
      if (!state.showLegs && libCat === 'legs') libCat = 'all';
      if (!state.showLegs) state.builder.includeLegs = false;
      saveState(); render();
    };
    main.querySelectorAll('.preset-card').forEach(card => {
      card.onclick = () => {
        window.RRAudio.tap();
        const preset = window.RRData.PRESETS.find(x => x.id === card.getAttribute('data-preset'));
        if (!preset) return;
        const list = [];
        for (let r = 0; r < preset.rounds; r++) {
          preset.exercises.forEach(id => {
            const ex = window.RRData.byId[id];
            if (ex) list.push(ex);
          });
        }
        openSafetyModal(loc(preset.title), list);
      };
    });
  }

  function buildCustomSession() {
    const b = state.builder;
    const cfg = window.RRData.INTENSITIES[state.intensity] || window.RRData.INTENSITIES.medium;
    const slotSec = cfg.work + cfg.rest;
    const targetCount = Math.max(4, Math.round((b.duration * 60) / slotSec));

    let pool = window.RRData.EXERCISES.filter(e => e.cat !== 'legs');
    if (b.eq !== 'all') {
      const eqPool = pool.filter(e => e.eq === b.eq || e.eq === 'none');
      if (eqPool.length >= 4) pool = eqPool;
    }
    if (b.focus !== 'mix') {
      const focPool = pool.filter(e => e.cat === b.focus);
      if (focPool.length >= 3) pool = focPool;
    }

    const legCount = (state.showLegs && b.includeLegs) ? 2 : 0;
    const mainCount = Math.max(2, targetCount - legCount);
    const seq = [];
    for (let i = 0; i < mainCount; i++) {
      seq.push(pool[i % pool.length]);
    }
    if (legCount > 0) {
      const legs = window.RRData.EXERCISES.filter(e => e.cat === 'legs');
      for (let i = 0; i < legCount && i < legs.length; i++) seq.push(legs[i]);
    }
    return seq;
  }

  function renderBuilder(main) {
    const b = state.builder;
    const seq = buildCustomSession();
    const mins = estimateMinutes(seq.length, 1);

    main.innerHTML = `
      <div class="view-inner">
        <div class="comic-card">
          <h2 style="margin:0 0 4px;font-family:var(--font-head);font-size:1.45rem">${esc(t('builder_title'))}</h2>
          <p style="margin:0 0 14px;color:var(--muted);font-size:0.86rem">${esc(t('builder_sub'))}</p>

          <div class="builder-sec">
            <label>${esc(t('builder_equip'))}</label>
            <div class="option-grid" id="b-eq">
              ${[['all','eq_all'],['none','eq_none'],['band','eq_band'],['dumbbell','eq_dumbbell']].map(([v,k]) =>
                `<button class="chip ${b.eq===v?'active':''}" data-v="${v}" type="button">${esc(t(k))}</button>`
              ).join('')}
            </div>
          </div>

          <div class="builder-sec">
            <label>${esc(t('builder_duration'))}</label>
            <div class="option-grid" id="b-dur">
              ${[6, 10, 15, 20].map(d =>
                `<button class="chip ${b.duration===d?'active':''}" data-v="${d}" type="button">${d} ${esc(t('min_short'))}</button>`
              ).join('')}
            </div>
          </div>

          <div class="builder-sec">
            <label>${esc(t('builder_focus'))}</label>
            <div class="option-grid" id="b-foc">
              ${[['mix','focus_mix'],['strength','focus_strength'],['cardio','focus_cardio'],['core','focus_core'],['shoulder','focus_shoulder']].map(([v,k]) =>
                `<button class="chip ${b.focus===v?'active':''}" data-v="${v}" type="button">${esc(t(k))}</button>`
              ).join('')}
            </div>
          </div>

          ${state.showLegs ? `
            <div class="builder-sec" style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#F4F0FF;padding:10px;border-radius:12px;border:2px solid var(--ink)">
              <div>
                <div style="font-weight:800;font-size:0.86rem">🌿 ${esc(t('builder_legs_toggle'))}</div>
                <div style="font-size:0.75rem;color:var(--muted)">${esc(t('builder_legs_hint'))}</div>
              </div>
              <button id="b-legs" class="toggle-pill ${b.includeLegs?'on':''}" type="button">
                <span class="toggle-dot"></span><span>${esc(b.includeLegs ? t('on') : t('off'))}</span>
              </button>
            </div>
          ` : ''}
        </div>

        <div class="comic-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <strong>${esc(t('builder_preview'))}</strong>
            <span class="pill">⏱ ~${mins} ${esc(t('min_short'))} · ${seq.length} ${esc(t('ex_count'))}</span>
          </div>
          <div class="preview-list">
            ${seq.map((ex, i) => `<span class="pill ${ex.cat==='legs'?'pill-opt':''}">${i+1}. ${esc(loc(ex.name))}</span>`).join('')}
          </div>
          <button id="b-start" class="btn btn-primary btn-block" style="margin-top:14px" type="button">${esc(t('builder_start'))}</button>
        </div>
      </div>
    `;

    main.querySelectorAll('#b-eq .chip').forEach(c => c.onclick = () => {
      window.RRAudio.tap(); state.builder.eq = c.getAttribute('data-v'); saveState(); render();
    });
    main.querySelectorAll('#b-dur .chip').forEach(c => c.onclick = () => {
      window.RRAudio.tap(); state.builder.duration = Number(c.getAttribute('data-v')); saveState(); render();
    });
    main.querySelectorAll('#b-foc .chip').forEach(c => c.onclick = () => {
      window.RRAudio.tap(); state.builder.focus = c.getAttribute('data-v'); saveState(); render();
    });
    const bLegs = main.querySelector('#b-legs');
    if (bLegs) bLegs.onclick = () => {
      window.RRAudio.tap(); state.builder.includeLegs = !state.builder.includeLegs; saveState(); render();
    };
    main.querySelector('#b-start').onclick = () => {
      window.RRAudio.tap();
      openSafetyModal(t('builder_title') + ' (' + mins + ' ' + t('min_short') + ')', seq);
    };
  }

  function renderLibrary(main) {
    const cats = window.RRData.CATEGORIES.filter(c => state.showLegs || !c.optional);
    const catColors = {};
    window.RRData.CATEGORIES.forEach(c => { catColors[c.id] = c.color; });

    const list = window.RRData.EXERCISES.filter(e => {
      if (!state.showLegs && e.cat === 'legs') return false;
      if (libCat !== 'all' && e.cat !== libCat) return false;
      if (libEq !== 'all' && e.eq !== libEq) return false;
      return true;
    });

    const eqLabel = eq => eq === 'none' ? t('eq_none') : (eq === 'band' ? t('eq_band') : t('eq_dumbbell'));

    main.innerHTML = `
      <div class="view-inner">
        <h2 class="sec-head" style="margin-top:2px">${esc(t('lib_title'))} <span class="pill">${list.length}</span></h2>

        <div class="chip-row" id="lib-cats">
          <button class="chip ${libCat==='all'?'active':''}" data-cat="all" type="button">${esc(t('lib_all'))}</button>
          ${cats.map(c => `
            <button class="chip ${libCat===c.id?'active':''}" data-cat="${c.id}" type="button">${c.icon} ${esc(t('cat_' + c.id))}</button>
          `).join('')}
        </div>

        <div class="chip-row" id="lib-eqs">
          ${[['all','eq_all'],['none','eq_none'],['band','eq_band'],['dumbbell','eq_dumbbell']].map(([v,k]) => `
            <button class="chip ${libEq===v?'active-alt':''}" data-eq="${v}" type="button">${esc(t(k))}</button>
          `).join('')}
        </div>

        <div class="ex-grid">
          ${list.length ? list.map(ex => `
            <button class="ex-card" data-ex="${ex.id}" type="button">
              <span class="ex-dot" style="background:${catColors[ex.cat] || '#FF6B2B'}"></span>
              <span class="ex-info">
                <div class="ex-name">${esc(loc(ex.name))}</div>
                <div class="ex-sub">${esc(loc(ex.muscles))} · <b>${esc(eqLabel(ex.eq))}</b></div>
              </span>
              <span style="font-size:1.1rem">▶</span>
            </button>
          `).join('') : `<div class="comic-card">${esc(t('lib_empty'))}</div>`}
        </div>
      </div>
    `;

    main.querySelectorAll('#lib-cats .chip').forEach(c => c.onclick = () => {
      window.RRAudio.tap(); libCat = c.getAttribute('data-cat'); render();
    });
    main.querySelectorAll('#lib-eqs .chip').forEach(c => c.onclick = () => {
      window.RRAudio.tap(); libEq = c.getAttribute('data-eq'); render();
    });
    main.querySelectorAll('.ex-card').forEach(c => c.onclick = () => {
      window.RRAudio.tap();
      const ex = window.RRData.byId[c.getAttribute('data-ex')];
      if (ex) openExerciseModal(ex);
    });
  }

  function renderProgress(main) {
    const stats = calcStats();
    const pct = Math.min(100, Math.round((stats.weekCount / Math.max(1, state.weeklyGoal)) * 100));

    main.innerHTML = `
      <div class="view-inner">
        <h2 class="sec-head" style="margin-top:2px">${esc(t('prog_title'))}</h2>
        <div class="stats-strip">
          <div class="stat-box">
            <div class="stat-val">${stats.totalWorkouts}</div>
            <div class="stat-lbl">${esc(t('prog_total_workouts'))}</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${stats.totalMin}</div>
            <div class="stat-lbl">${esc(t('prog_total_min'))}</div>
          </div>
          <div class="stat-box">
            <div class="stat-val">${stats.streak} 🔥</div>
            <div class="stat-lbl">${esc(t('prog_streak'))}</div>
          </div>
        </div>

        <div class="comic-card">
          <div style="display:flex;justify-content:space-between;font-weight:800;font-size:0.9rem">
            <span>${esc(t('prog_week_status'))}</span>
            <span>${stats.weekCount} / ${state.weeklyGoal}</span>
          </div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        </div>

        <div class="comic-card">
          <h3 style="margin:0 0 8px;font-family:var(--font-head);font-size:1.2rem">${esc(t('prog_history'))}</h3>
          ${state.history.length ? state.history.slice(0, 15).map(h => `
            <div class="hist-item">
              <div>
                <div style="font-weight:800;font-size:0.92rem">${esc(h.title)}</div>
                <div style="font-size:0.75rem;color:var(--muted)">${new Date(h.ts).toLocaleDateString(state.lang === 'de' ? 'de-DE' : 'en-US')}</div>
              </div>
              <span class="pill">⏱ ${h.minutes} ${esc(t('min_short'))}</span>
            </div>
          `).join('') : `<p style="margin:0;color:var(--muted);font-size:0.88rem">${esc(t('prog_empty'))}</p>`}
        </div>
      </div>
    `;
  }

  // ==================== MODALS ====================
  function closeModal() {
    const ov = document.getElementById('modal-overlay');
    const stage = ov.querySelector('.athlete-stage');
    if (stage) window.RRAthlete.unmount(stage);
    ov.classList.add('hidden');
    ov.innerHTML = '';
  }

  function openExerciseModal(ex) {
    const ov = document.getElementById('modal-overlay');
    ov.classList.remove('hidden');
    ov.innerHTML = `
      <div class="modal-box">
        <div class="modal-head">
          <h3>${esc(loc(ex.name))}</h3>
          <button class="close-x" id="m-close" type="button" aria-label="Close">✕</button>
        </div>
        <div class="stage-card" style="margin-bottom:10px">
          <div class="athlete-stage" id="m-stage"></div>
        </div>
        <div style="margin-bottom:8px">
          <span class="pill">${esc(t('lib_muscles'))}: ${esc(loc(ex.muscles))}</span>
          ${ex.cat === 'legs' ? `<span class="pill pill-opt">${esc(t('optional_badge'))}</span>` : ''}
        </div>
        <p style="margin:6px 0;font-size:0.92rem;font-weight:700;line-height:1.35">${esc(loc(ex.cue))}</p>
        <p style="margin:6px 0 14px;font-size:0.82rem;color:var(--muted);background:#FFF3C4;padding:8px 10px;border-radius:10px;border:1.5px solid var(--ink)">
          💡 <b>${esc(t('lib_tip'))}:</b> ${esc(loc(ex.tip))}
        </p>
        <button class="btn btn-primary btn-block" id="m-practice" type="button">${esc(t('lib_practice'))}</button>
      </div>
    `;
    window.RRAthlete.mount(ov.querySelector('#m-stage'), ex.anim, ex.eq);
    ov.querySelector('#m-close').onclick = closeModal;
    ov.onclick = e => { if (e.target === ov) closeModal(); };
    ov.querySelector('#m-practice').onclick = () => {
      window.RRAudio.tap();
      closeModal();
      openSafetyModal(loc(ex.name), [ex]);
    };
  }

  function openSafetyModal(title, exercises) {
    const ov = document.getElementById('modal-overlay');
    ov.classList.remove('hidden');
    ov.innerHTML = `
      <div class="modal-box">
        <div class="modal-head">
          <h3>🔒 ${esc(t('safety_title'))}</h3>
          <button class="close-x" id="s-close" type="button" aria-label="Close">✕</button>
        </div>
        <div style="font-weight:900;font-size:0.95rem;margin-bottom:6px">${esc(title)} · ${exercises.length} ${esc(t('ex_count'))}</div>
        <ul class="safety-list">
          <li class="brake-hi"><span>🛞</span><span>${esc(t('safety_brake'))}</span></li>
          <li><span>🪑</span><span>${esc(t('safety_posture'))}</span></li>
          <li><span>⚠️</span><span>${esc(t('safety_pain'))}</span></li>
        </ul>
        <button class="btn btn-primary btn-block" id="s-go" type="button">${esc(t('safety_go'))}</button>
      </div>
    `;
    ov.querySelector('#s-close').onclick = closeModal;
    ov.onclick = e => { if (e.target === ov) closeModal(); };
    ov.querySelector('#s-go').onclick = () => {
      window.RRAudio.unlock();
      window.RRAudio.startWork();
      closeModal();
      startWorkoutPlayer(title, exercises);
    };
  }

  function openSettingsModal() {
    const ov = document.getElementById('modal-overlay');
    ov.classList.remove('hidden');
    ov.innerHTML = `
      <div class="modal-box">
        <div class="modal-head">
          <h3>⚙️ ${esc(t('settings_title'))}</h3>
          <button class="close-x" id="set-close" type="button" aria-label="Close">✕</button>
        </div>

        <div class="set-row">
          <span class="set-lbl">${esc(t('set_lang'))}</span>
          <div class="seg-group">
            <button class="seg-btn ${state.lang==='de'?'active':''}" id="lang-de" type="button">DE 🇩🇪</button>
            <button class="seg-btn ${state.lang==='en'?'active':''}" id="lang-en" type="button">EN 🇬🇧</button>
          </div>
        </div>

        <div class="set-row">
          <span class="set-lbl">🌿 ${esc(t('set_legs'))}</span>
          <button class="toggle-pill ${state.showLegs?'on':''}" id="set-legs" type="button">
            <span class="toggle-dot"></span><span>${esc(state.showLegs ? t('on') : t('off'))}</span>
          </button>
        </div>

        <div class="set-row">
          <span class="set-lbl">🔊 ${esc(t('set_sound'))}</span>
          <button class="toggle-pill ${state.sound?'on':''}" id="set-sound" type="button">
            <span class="toggle-dot"></span><span>${esc(state.sound ? t('on') : t('off'))}</span>
          </button>
        </div>

        <div class="set-row">
          <span class="set-lbl">📳 ${esc(t('set_vib'))}</span>
          <button class="toggle-pill ${state.vibration?'on':''}" id="set-vib" type="button">
            <span class="toggle-dot"></span><span>${esc(state.vibration ? t('on') : t('off'))}</span>
          </button>
        </div>

        <div class="set-row">
          <span class="set-lbl">🎯 ${esc(t('set_goal'))}</span>
          <div class="seg-group">
            ${[2,3,4,5].map(g => `<button class="seg-btn ${state.weeklyGoal===g?'active':''}" data-g="${g}" type="button">${g}</button>`).join('')}
          </div>
        </div>

        <div class="set-row">
          <button class="btn btn-ghost btn-sm" id="set-reset" type="button">🗑️ ${esc(t('set_reset'))}</button>
          <button class="btn btn-primary btn-sm" id="set-done" type="button">${esc(t('set_close'))}</button>
        </div>
      </div>
    `;

    ov.querySelector('#set-close').onclick = closeModal;
    ov.querySelector('#set-done').onclick = closeModal;
    ov.onclick = e => { if (e.target === ov) closeModal(); };
    ov.querySelector('#lang-de').onclick = () => {
      state.lang = 'de'; saveState(); render(); openSettingsModal();
    };
    ov.querySelector('#lang-en').onclick = () => {
      state.lang = 'en'; saveState(); render(); openSettingsModal();
    };
    ov.querySelector('#set-legs').onclick = () => {
      state.showLegs = !state.showLegs;
      if (!state.showLegs && libCat === 'legs') libCat = 'all';
      saveState(); render(); openSettingsModal();
    };
    ov.querySelector('#set-sound').onclick = () => {
      state.sound = !state.sound; saveState(); syncAudio(); openSettingsModal();
    };
    ov.querySelector('#set-vib').onclick = () => {
      state.vibration = !state.vibration; saveState(); syncAudio(); openSettingsModal();
    };
    ov.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      state.weeklyGoal = Number(b.getAttribute('data-g')); saveState(); render(); openSettingsModal();
    });
    ov.querySelector('#set-reset').onclick = () => {
      if (confirm(t('set_reset_confirm'))) {
        state.history = []; saveState(); render(); closeModal();
      }
    };
  }

  // ==================== INTERACTIVE WORKOUT PLAYER ====================
  function startWorkoutPlayer(title, exercises) {
    const cfg = window.RRData.INTENSITIES[state.intensity] || window.RRData.INTENSITIES.medium;
    player = {
      title,
      exercises,
      index: 0,
      phase: 'work', // 'work' | 'rest' | 'done'
      timeLeft: cfg.work,
      workSec: cfg.work,
      restSec: cfg.rest,
      paused: false,
      startedAt: Date.now(),
      timerId: null
    };
    renderPlayer();
    player.timerId = setInterval(tickPlayer, 1000);
  }

  function stopPlayer() {
    if (player && player.timerId) clearInterval(player.timerId);
    const ov = document.getElementById('player-overlay');
    const st = ov.querySelector('.athlete-stage');
    if (st) window.RRAthlete.unmount(st);
    ov.classList.add('hidden');
    ov.innerHTML = '';
    player = null;
  }

  function tickPlayer() {
    if (!player || player.paused || player.phase === 'done') return;
    player.timeLeft -= 1;
    if (player.timeLeft <= 3 && player.timeLeft > 0) {
      window.RRAudio.tick();
    }
    if (player.timeLeft <= 0) {
      advancePlayer();
      return;
    }
    const tEl = document.getElementById('p-timer');
    if (tEl) tEl.textContent = formatTime(player.timeLeft);
  }

  function advancePlayer() {
    if (!player) return;
    if (player.phase === 'work') {
      if (player.index >= player.exercises.length - 1) {
        finishPlayer();
        return;
      }
      player.phase = 'rest';
      player.timeLeft = player.restSec;
      window.RRAudio.restChime();
    } else {
      player.index += 1;
      player.phase = 'work';
      player.timeLeft = player.workSec;
      window.RRAudio.startWork();
    }
    renderPlayer();
  }

  function finishPlayer() {
    if (!player) return;
    clearInterval(player.timerId);
    player.phase = 'done';
    window.RRAudio.finishFanfare();
    const elapsedMin = Math.max(1, Math.round((Date.now() - player.startedAt) / 60000));
    state.history.unshift({
      ts: Date.now(),
      title: player.title,
      minutes: elapsedMin,
      exercises: player.exercises.length
    });
    if (state.history.length > 60) state.history.length = 60;
    saveState();
    render();
    renderPlayerDone(elapsedMin);
  }

  function formatTime(s) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m > 0 ? `${m}:${String(r).padStart(2, '0')}` : `${r}s`;
  }

  function renderPlayer() {
    const ov = document.getElementById('player-overlay');
    const oldSt = ov.querySelector('.athlete-stage');
    if (oldSt) window.RRAthlete.unmount(oldSt);
    ov.classList.remove('hidden');

    const ex = player.exercises[player.index];
    const nextEx = player.exercises[player.index + 1];
    const shownEx = player.phase === 'rest' && nextEx ? nextEx : ex;
    const pct = Math.round(((player.index + (player.phase === 'rest' ? 0.5 : 0)) / player.exercises.length) * 100);

    ov.innerHTML = `
      <div class="player-top">
        <button class="btn btn-ghost btn-sm" id="p-quit" type="button">✕ ${esc(t('btn_quit'))}</button>
        <span class="brake-pill">${esc(t('brake_warn'))}</span>
        <span class="pill">${player.index + 1} / ${player.exercises.length}</span>
      </div>
      <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
      <div class="player-grid">
        <div class="stage-card">
          <span class="phase-badge ${player.phase}">${esc(player.phase === 'work' ? t('phase_work') : t('phase_rest'))}</span>
          <div class="athlete-stage" id="p-stage"></div>
        </div>
        <div class="player-info">
          <div class="timer-row">
            <div>
              <h2 class="ex-title-lg">${esc(loc(shownEx.name))}</h2>
              <div class="ex-next">${player.phase === 'rest' ? esc(t('up_next')) : (nextEx ? esc(t('up_next')) + ': ' + esc(loc(nextEx.name)) : '🏁 Final!')}</div>
            </div>
            <div class="timer-big" id="p-timer">${formatTime(player.timeLeft)}</div>
          </div>
          <p class="ex-cue">${esc(loc(shownEx.cue))}</p>
          <div class="player-controls">
            <button class="btn ${player.paused ? 'btn-teal' : 'btn-ghost'}" id="p-pause" type="button">
              ${player.paused ? '▶ ' + esc(t('btn_resume')) : '⏸ ' + esc(t('btn_pause'))}
            </button>
            <button class="btn btn-ghost" id="p-plus10" type="button">${esc(t('btn_plus10'))}</button>
            <button class="btn btn-primary" id="p-skip" type="button">${esc(t('btn_skip'))} ⏭</button>
          </div>
        </div>
      </div>
    `;

    window.RRAthlete.mount(ov.querySelector('#p-stage'), shownEx.anim, shownEx.eq, {
      isPaused: () => !player || player.paused
    });

    ov.querySelector('#p-quit').onclick = () => { window.RRAudio.tap(); stopPlayer(); };
    ov.querySelector('#p-pause').onclick = () => {
      window.RRAudio.tap();
      player.paused = !player.paused;
      const b = ov.querySelector('#p-pause');
      b.className = 'btn ' + (player.paused ? 'btn-teal' : 'btn-ghost');
      b.textContent = player.paused ? '▶ ' + t('btn_resume') : '⏸ ' + t('btn_pause');
    };
    ov.querySelector('#p-plus10').onclick = () => {
      window.RRAudio.tap();
      player.timeLeft += 10;
      const tEl = document.getElementById('p-timer');
      if (tEl) tEl.textContent = formatTime(player.timeLeft);
    };
    ov.querySelector('#p-skip').onclick = () => { window.RRAudio.tap(); advancePlayer(); };
  }

  function renderPlayerDone(mins) {
    const ov = document.getElementById('player-overlay');
    const oldSt = ov.querySelector('.athlete-stage');
    if (oldSt) window.RRAthlete.unmount(oldSt);
    ov.innerHTML = `
      <div style="margin:auto;max-width:420px;width:100%" class="comic-card">
        <div style="text-align:center;font-size:3rem">🏆</div>
        <h2 style="text-align:center;font-family:var(--font-head);font-size:1.8rem;margin:4px 0">${esc(t('done_title'))}</h2>
        <p style="text-align:center;color:var(--muted);margin:0 0 14px">${esc(t('done_sub'))}</p>
        <div class="stats-strip" style="grid-template-columns:1fr 1fr">
          <div class="stat-box"><div class="stat-val">${mins} ${esc(t('min_short'))}</div><div class="stat-lbl">${esc(t('done_time'))}</div></div>
          <div class="stat-box"><div class="stat-val">${player.exercises.length}</div><div class="stat-lbl">${esc(t('done_exs'))}</div></div>
        </div>
        <button class="btn btn-primary btn-block" id="p-done-home" type="button">${esc(t('done_home'))}</button>
      </div>
    `;
    ov.querySelector('#p-done-home').onclick = () => { window.RRAudio.tap(); stopPlayer(); };
  }

  // ==================== BOOT ====================
  function init() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.onclick = () => {
        window.RRAudio.unlock();
        window.RRAudio.tap();
        currentTab = btn.getAttribute('data-tab');
        render();
      };
    });
    document.getElementById('btn-settings').onclick = () => {
      window.RRAudio.unlock(); window.RRAudio.tap(); openSettingsModal();
    };
    document.getElementById('btn-sound-quick').onclick = () => {
      window.RRAudio.unlock();
      state.sound = !state.sound;
      saveState(); syncAudio();
      if (state.sound) window.RRAudio.tap();
    };

    if ('serviceWorker' in navigator && location.protocol === 'https:') {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    render();
  }

  window.__back = function() {
    const mov = document.getElementById('modal-overlay');
    if (mov && !mov.classList.contains('hidden')) { closeModal(); return true; }
    const pov = document.getElementById('player-overlay');
    if (pov && !pov.classList.contains('hidden')) { stopPlayer(); return true; }
    if (currentTab !== 'home') { currentTab = 'home'; render(); return true; }
    return false;
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
