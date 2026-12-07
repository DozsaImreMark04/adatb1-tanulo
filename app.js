(() => {
  'use strict';

  const GROUPS = window.ADATB1_GROUPS || [];
  const ALL_TOPICS = GROUPS.flatMap(g => g.topics.map(t => ({ ...t, groupId: g.id, groupTitle: g.title })));
  const QUIZ_BANK = window.ADATB1_QUIZ || [];

  const STORAGE_KEY = 'adatb1_progress_v1';
  let progress = loadProgress();

  let activeGroup = 'all';
  let statusFilter = 'all';
  let searchQuery = '';

  // Flashcards state
  let fcDeck = [...ALL_TOPICS];
  let fcIndex = 0;
  let fcFlipped = false;

  // Quiz state
  let quizQuestions = [];
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;

  // --- Persistence helpers ---
  function loadProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch { /* ignore storage restrictions */ }
    updateProgressUI();
  }

  function getTopicStatus(id) {
    return progress[id] || 'todo';
  }

  function setTopicStatus(id, status) {
    if (status === 'todo') {
      delete progress[id];
    } else {
      progress[id] = status;
    }
    saveProgress();
  }

  function updateProgressUI() {
    const total = ALL_TOPICS.length;
    let mastered = 0;
    let review = 0;
    for (const t of ALL_TOPICS) {
      const s = getTopicStatus(t.id);
      if (s === 'mastered') mastered++;
      else if (s === 'review') review++;
    }
    const todo = total - mastered - review;

    document.getElementById('mastered-count').textContent = mastered;
    document.getElementById('total-count').textContent = total;
    document.getElementById('progress-fill').style.width = `${total ? Math.round((mastered / total) * 100) : 0}%`;

    const statsGrid = document.getElementById('stats-grid');
    if (statsGrid) {
      statsGrid.innerHTML = `
        <div class="stat-box"><strong>${mastered}</strong><span>Megtanult</span></div>
        <div class="stat-box"><strong>${review}</strong><span>Ismétlendő</span></div>
        <div class="stat-box"><strong>${todo}</strong><span>Hátralévő</span></div>
      `;
    }
  }

  // --- Theme / Dark mode (modern-web-guidance: dark-mode-toggle) ---
  const themeMeta = document.querySelector('meta[name="color-scheme"]');
  const themeRadios = document.querySelectorAll('input[name="theme-pref"]');
  const systemThemeLabel = document.getElementById('theme-system-label');
  const darkMql = window.matchMedia('(prefers-color-scheme: dark)');

  function getStoredTheme() {
    try {
      const v = localStorage.getItem('color-scheme');
      return v === 'light' || v === 'dark' ? v : null;
    } catch {
      return null;
    }
  }

  function applyThemeFromStorage() {
    const stored = getStoredTheme();
    themeMeta.content = stored ?? 'light dark';
    const selectedVal = stored ?? 'system';
    for (const r of themeRadios) {
      r.checked = r.value === selectedVal;
    }
  }

  function updateSystemThemeLabel() {
    const current = darkMql.matches ? 'sötét' : 'világos';
    systemThemeLabel.textContent = `Rendszer (jelenleg ${current})`;
  }

  for (const r of themeRadios) {
    r.addEventListener('change', () => {
      if (!r.checked) return;
      try {
        if (r.value === 'system') {
          localStorage.removeItem('color-scheme');
        } else {
          localStorage.setItem('color-scheme', r.value);
        }
      } catch { /* still apply in-memory */ }
      themeMeta.content = r.value === 'system' ? 'light dark' : r.value;
    });
  }

  window.addEventListener('storage', (e) => {
    if (e.key === 'color-scheme') applyThemeFromStorage();
    if (e.key === STORAGE_KEY) {
      progress = loadProgress();
      updateProgressUI();
      renderTopics();
    }
  });
  darkMql.addEventListener('change', updateSystemThemeLabel);
  updateSystemThemeLabel();
  applyThemeFromStorage();

  // --- Native Dialog fallbacks (modern-web-guidance: dialog) ---
  const settingsDialog = document.getElementById('settings-dialog');
  const openSettingsBtn = document.getElementById('open-settings-btn');

  if (!Object.hasOwn(HTMLButtonElement.prototype, 'commandForElement')) {
    openSettingsBtn.addEventListener('click', () => settingsDialog.showModal());
  }

  settingsDialog.addEventListener('close', () => {
    settingsDialog.returnValue = '';
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    settingsDialog.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, settingsDialog); });
    settingsDialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && outside(e, settingsDialog)) settingsDialog.close();
    });
  }

  document.getElementById('reset-progress-btn').addEventListener('click', () => {
    if (confirm('Biztosan törlöd az összes mentett tanulási haladást?')) {
      progress = {};
      saveProgress();
      renderTopics();
      renderFlashcard();
    }
  });

  // --- Tabs (modern-web-guidance: tabs) ---
  const tablist = document.querySelector('[role="tablist"]');
  const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
  const panels = tabs.map(t => document.querySelector(`[role="tabpanel"][aria-labelledby="${t.id}"]`));

  function selectTab(selectedTab, focus = false) {
    tabs.forEach((tab, i) => {
      const isSelected = tab === selectedTab;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.toggleAttribute('focusgroupstart', isSelected);
      const panel = panels[i];
      if (isSelected) {
        panel.hidden = false;
        panel.setAttribute('tabindex', '0');
      } else {
        panel.hidden = 'until-found';
        panel.removeAttribute('tabindex');
      }
    });
    selectedTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (focus) selectedTab.focus();
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('focus', () => selectTab(tab));
  });

  // Keyboard arrow fallback when focusgroup is not supported natively
  if (!Object.hasOwn(HTMLElement.prototype, 'focusGroup')) {
    tablist.addEventListener('keydown', (e) => {
      const idx = tabs.indexOf(document.activeElement);
      if (idx === -1) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        selectTab(tabs[(idx + 1) % tabs.length], true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        selectTab(tabs[(idx - 1 + tabs.length) % tabs.length], true);
      } else if (e.key === 'Home') {
        e.preventDefault();
        selectTab(tabs[0], true);
      } else if (e.key === 'End') {
        e.preventDefault();
        selectTab(tabs[tabs.length - 1], true);
      }
    });
  }

  // Sync tab state if browser find-in-page reveals a hidden="until-found" panel
  panels.forEach((panel, i) => {
    panel.addEventListener('beforematch', () => selectTab(tabs[i]));
  });

  // --- Sidebar & Selects Population ---
  function populateNavigationAndSelects() {
    const groupNav = document.getElementById('group-nav');
    const fcSelect = document.getElementById('fc-group-select');
    const quizSelect = document.getElementById('quiz-group-select');

    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'group-btn active';
    allBtn.dataset.group = 'all';
    allBtn.innerHTML = `<span>Összes témakör</span><span class="group-count">${ALL_TOPICS.length}</span>`;
    groupNav.appendChild(allBtn);

    for (const g of GROUPS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'group-btn';
      btn.dataset.group = g.id;
      btn.innerHTML = `<span>${g.shortTitle}</span><span class="group-count">${g.topics.length}</span>`;
      groupNav.appendChild(btn);

      const optFc = document.createElement('option');
      optFc.value = g.id;
      optFc.textContent = `${g.number}. ${g.title} (${g.topics.length} kártya)`;
      fcSelect.appendChild(optFc);

      const qCount = QUIZ_BANK.filter(q => q.groupId === g.id).length;
      const optQ = document.createElement('option');
      optQ.value = g.id;
      optQ.textContent = `${g.number}. ${g.title} (${qCount} kérdés)`;
      quizSelect.appendChild(optQ);
    }

    groupNav.addEventListener('click', (e) => {
      const btn = e.target.closest('.group-btn');
      if (!btn) return;
      activeGroup = btn.dataset.group;
      groupNav.querySelectorAll('.group-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderTopics();
    });
  }

  // --- Study View Rendering ---
  function escapeHtml(str) {
    return str
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;');
  }

  function matchesFilters(topic) {
    if (activeGroup !== 'all' && topic.groupId !== activeGroup) return false;
    const status = getTopicStatus(topic.id);
    if (statusFilter !== 'all' && status !== statusFilter) return false;
    if (searchQuery) {
      const hay = `${topic.num} ${topic.title} ${topic.summary} ${topic.keyPoints.join(' ')} ${topic.examTip || ''}`.toLowerCase();
      if (!hay.includes(searchQuery)) return false;
    }
    return true;
  }

  function renderTopics() {
    const container = document.getElementById('topics-accordion');
    const meta = document.getElementById('results-meta');
    container.innerHTML = '';

    let shownCount = 0;
    const frag = document.createDocumentFragment();

    for (const g of GROUPS) {
      const filtered = g.topics
        .map(t => ({ ...t, groupId: g.id }))
        .filter(matchesFilters);

      if (filtered.length === 0) continue;
      shownCount += filtered.length;

      const banner = document.createElement('div');
      banner.className = 'group-banner';
      banner.innerHTML = `<h2>${g.number}. ${g.title}</h2><span>${filtered.length} tétel</span>`;
      frag.appendChild(banner);

      for (const t of filtered) {
        const status = getTopicStatus(t.id);
        const details = document.createElement('details');
        details.className = 'topic-item';
        details.dataset.topicId = t.id;
        details.dataset.status = status;

        const badgeHtml = status === 'mastered'
          ? '<span class="status-badge mastered">Megtanult</span>'
          : status === 'review'
            ? '<span class="status-badge review">Ismétlendő</span>'
            : '';

        const tableHtml = t.table ? `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr>${t.table.headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
              <tbody>${t.table.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>
        ` : '';

        const codeHtml = t.code
          ? `<pre class="code-block"><code>${escapeHtml(t.code.content)}</code></pre>`
          : '';

        const tipHtml = t.examTip
          ? `<div class="exam-tip"><strong>Vizsgatipp:</strong> ${t.examTip}</div>`
          : '';

        details.innerHTML = `
          <summary>
            <span class="topic-num">${t.num}.</span>
            <span class="topic-title">${t.title}</span>
            ${badgeHtml}
          </summary>
          <div class="topic-body">
            <p class="topic-summary">${t.summary}</p>
            <ul class="topic-points">${t.keyPoints.map(p => `<li>${p}</li>`).join('')}</ul>
            ${tableHtml}
            ${codeHtml}
            ${tipHtml}
            <div class="topic-actions">
              <span class="topic-actions-label">Állapot:</span>
              <button type="button" class="status-btn ${status === 'mastered' ? 'active-mastered' : ''}" data-set-status="mastered">✓ Tudom</button>
              <button type="button" class="status-btn ${status === 'review' ? 'active-review' : ''}" data-set-status="review">↻ Ismétlendő</button>
              <button type="button" class="status-btn" data-set-status="todo">Alapállapot</button>
            </div>
          </div>
        `;
        frag.appendChild(details);
      }
    }

    if (shownCount === 0) {
      const empty = document.createElement('div');
      empty.className = 'empty-state';
      empty.textContent = 'Nincs a szűrőknek megfelelő tétel. Próbálj más kulcsszót vagy állítsd vissza a szűrőt!';
      frag.appendChild(empty);
    }

    container.appendChild(frag);
    meta.textContent = `Megjelenítve: ${shownCount} / ${ALL_TOPICS.length} tétel`;
    syncToggleAllButton();
  }

  // Status buttons inside accordion
  document.getElementById('topics-accordion').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-set-status]');
    if (!btn) return;
    const details = btn.closest('details.topic-item');
    const id = details.dataset.topicId;
    const newStatus = btn.dataset.setStatus;
    setTopicStatus(id, newStatus);

    if (statusFilter !== 'all' && statusFilter !== newStatus) {
      renderTopics();
      return;
    }

    details.dataset.status = newStatus;
    const summary = details.querySelector(':scope > summary');
    summary.querySelector('.status-badge')?.remove();
    if (newStatus === 'mastered') {
      summary.insertAdjacentHTML('beforeend', '<span class="status-badge mastered">Megtanult</span>');
    } else if (newStatus === 'review') {
      summary.insertAdjacentHTML('beforeend', '<span class="status-badge review">Ismétlendő</span>');
    }
    details.querySelectorAll('[data-set-status]').forEach(b => {
      b.classList.toggle('active-mastered', b.dataset.setStatus === 'mastered' && newStatus === 'mastered');
      b.classList.toggle('active-review', b.dataset.setStatus === 'review' && newStatus === 'review');
    });
  });

  // Expand / Collapse All (modern-web-guidance: accordion with command + click fallback)
  const toggleAllBtn = document.getElementById('toggle-all-btn');
  const accordionEl = document.getElementById('topics-accordion');

  function runToggleAll() {
    const expand = toggleAllBtn.getAttribute('aria-expanded') !== 'true';
    for (const d of accordionEl.querySelectorAll(':scope > details')) {
      d.open = expand;
    }
    syncToggleAllButton();
  }

  function syncToggleAllButton() {
    const items = accordionEl.querySelectorAll(':scope > details');
    const allOpen = items.length > 0 && Array.prototype.every.call(items, d => d.open);
    toggleAllBtn.setAttribute('aria-expanded', String(allOpen));
  }

  if (Object.hasOwn(HTMLButtonElement.prototype, 'commandForElement')) {
    document.addEventListener('command', (e) => {
      if (e.command !== '--toggle-all') return;
      runToggleAll();
    }, { capture: true });
  } else {
    toggleAllBtn.addEventListener('click', runToggleAll);
  }

  document.addEventListener('toggle', (e) => {
    if (!e.target.matches('#topics-accordion > details')) return;
    syncToggleAllButton();
  }, { capture: true });

  // Search & Status filter chips
  document.getElementById('search-input').addEventListener('input', (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    renderTopics();
  });

  document.querySelector('.filter-pills').addEventListener('click', (e) => {
    const chip = e.target.closest('[data-status-filter]');
    if (!chip) return;
    statusFilter = chip.dataset.statusFilter;
    document.querySelectorAll('[data-status-filter]').forEach(c => c.classList.toggle('active', c === chip));
    renderTopics();
  });

  // --- Flashcards ---
  function buildFlashcardDeck() {
    const filter = document.getElementById('fc-group-select').value;
    if (filter === 'all') {
      fcDeck = [...ALL_TOPICS];
    } else if (filter === 'review') {
      fcDeck = ALL_TOPICS.filter(t => getTopicStatus(t.id) !== 'mastered');
    } else {
      fcDeck = ALL_TOPICS.filter(t => t.groupId === filter);
    }
    fcIndex = 0;
    fcFlipped = false;
    renderFlashcard();
  }

  function renderFlashcard() {
    const card = document.getElementById('fc-card');
    const badge = document.getElementById('fc-topic-badge');
    const side = document.getElementById('fc-side-label');
    const body = document.getElementById('fc-body');
    const counter = document.getElementById('fc-counter');

    if (fcDeck.length === 0) {
      card.classList.remove('flipped');
      badge.textContent = 'Kész!';
      side.textContent = 'GRATULÁLOK';
      body.textContent = 'Minden tételt megtanultál ebben a szűrésben!';
      counter.textContent = '0 / 0';
      return;
    }

    const item = fcDeck[fcIndex];
    const status = getTopicStatus(item.id);
    const statusSuffix = status === 'mastered' ? ' · ✓ Tudom' : status === 'review' ? ' · ↻ Ismétlendő' : '';

    badge.textContent = `${item.num}. tétel — ${item.title}${statusSuffix}`;
    side.textContent = fcFlipped ? 'VÁLASZ' : 'KÉRDÉS';
    body.textContent = fcFlipped ? item.flashcard.a : item.flashcard.q;
    card.classList.toggle('flipped', fcFlipped);
    card.setAttribute('aria-pressed', String(fcFlipped));
    counter.textContent = `${fcIndex + 1} / ${fcDeck.length}`;
  }

  function flipCard() {
    if (fcDeck.length === 0) return;
    fcFlipped = !fcFlipped;
    renderFlashcard();
  }

  function stepCard(delta) {
    if (fcDeck.length === 0) return;
    fcIndex = (fcIndex + delta + fcDeck.length) % fcDeck.length;
    fcFlipped = false;
    renderFlashcard();
  }

  document.getElementById('fc-card').addEventListener('click', flipCard);
  document.getElementById('fc-prev-btn').addEventListener('click', () => stepCard(-1));
  document.getElementById('fc-next-btn').addEventListener('click', () => stepCard(1));
  document.getElementById('fc-group-select').addEventListener('change', buildFlashcardDeck);

  document.getElementById('fc-shuffle-btn').addEventListener('click', () => {
    for (let i = fcDeck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [fcDeck[i], fcDeck[j]] = [fcDeck[j], fcDeck[i]];
    }
    fcIndex = 0;
    fcFlipped = false;
    renderFlashcard();
  });

  document.getElementById('fc-mark-review').addEventListener('click', () => {
    if (fcDeck.length === 0) return;
    setTopicStatus(fcDeck[fcIndex].id, 'review');
    renderTopics();
    stepCard(1);
  });

  document.getElementById('fc-mark-mastered').addEventListener('click', () => {
    if (fcDeck.length === 0) return;
    setTopicStatus(fcDeck[fcIndex].id, 'mastered');
    renderTopics();
    stepCard(1);
  });

  // Keyboard shortcuts when Flashcards tab is active
  document.addEventListener('keydown', (e) => {
    if (settingsDialog.open) return;
    if (document.getElementById('tab-flashcards').getAttribute('aria-selected') !== 'true') return;
    if (['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

    if (e.key === ' ' || (e.key === 'Enter' && document.activeElement === document.getElementById('fc-card'))) {
      e.preventDefault();
      flipCard();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepCard(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepCard(-1);
    } else if (e.key === '1') {
      document.getElementById('fc-mark-review').click();
    } else if (e.key === '2') {
      document.getElementById('fc-mark-mastered').click();
    }
  });

  // --- Quiz ---
  function startQuiz() {
    const group = document.getElementById('quiz-group-select').value;
    let pool = group === 'all' ? [...QUIZ_BANK] : QUIZ_BANK.filter(q => q.groupId === group);
    // Shuffle
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    quizQuestions = group === 'all' ? pool.slice(0, 15) : pool;
    quizIndex = 0;
    quizScore = 0;
    quizAnswered = false;
    renderQuiz();
  }

  function renderQuiz() {
    const container = document.getElementById('quiz-container');
    const progLabel = document.getElementById('quiz-progress-label');
    const scoreLabel = document.getElementById('quiz-score-label');

    const answeredCount = quizAnswered ? quizIndex + 1 : quizIndex;
    const pct = answeredCount ? Math.round((quizScore / answeredCount) * 100) : 0;
    scoreLabel.textContent = `Pontszám: ${quizScore} / ${answeredCount} (${pct}%)`;

    if (quizIndex >= quizQuestions.length) {
      progLabel.textContent = `Befejezve (${quizQuestions.length} kérdés)`;
      const finalPct = quizQuestions.length ? Math.round((quizScore / quizQuestions.length) * 100) : 0;
      const passed = finalPct >= 50;
      container.innerHTML = `
        <div class="quiz-result">
          <h2>${passed ? 'Sikeres gyakorlás! 🎉' : 'Érdemes még ismételni! 📚'}</h2>
          <div class="quiz-result-score" style="color: ${passed ? 'var(--success)' : 'var(--warn)'}">${finalPct}%</div>
          <p>${quizScore} helyes válasz a ${quizQuestions.length} kérdésből (vizsgakövetelmény: min. 50%).</p>
          <button type="button" class="btn btn-primary" id="quiz-again-btn">Újabb kör indítása</button>
        </div>
      `;
      document.getElementById('quiz-again-btn').addEventListener('click', startQuiz);
      return;
    }

    const q = quizQuestions[quizIndex];
    progLabel.textContent = `Kérdés: ${quizIndex + 1} / ${quizQuestions.length} (${q.topicNum}. tétel)`;

    container.innerHTML = `
      <h2 class="quiz-question">${q.q}</h2>
      <div class="quiz-options">
        ${q.options.map((opt, idx) => `<button type="button" class="quiz-opt" data-opt="${idx}">${String.fromCharCode(65 + idx)}) ${opt}</button>`).join('')}
      </div>
      <div id="quiz-feedback-slot"></div>
      <div class="quiz-footer">
        <button type="button" class="btn btn-primary" id="quiz-next-btn" hidden>${quizIndex + 1 < quizQuestions.length ? 'Következő kérdés →' : 'Eredmény megtekintése'}</button>
      </div>
    `;

    container.querySelector('.quiz-options').addEventListener('click', (e) => {
      if (quizAnswered) return;
      const btn = e.target.closest('.quiz-opt');
      if (!btn) return;

      quizAnswered = true;
      const chosen = Number(btn.dataset.opt);
      const isOk = chosen === q.correct;
      if (isOk) quizScore++;

      container.querySelectorAll('.quiz-opt').forEach((b, idx) => {
        b.disabled = true;
        if (idx === q.correct) b.classList.add('is-correct');
        else if (idx === chosen && !isOk) b.classList.add('is-wrong');
      });

      const fb = document.getElementById('quiz-feedback-slot');
      fb.innerHTML = `<div class="quiz-feedback ${isOk ? 'ok' : 'err'}"><strong>${isOk ? 'Helyes válasz!' : 'Nem egészen.'}</strong> ${q.explanation}</div>`;
      document.getElementById('quiz-next-btn').hidden = false;

      const curPct = Math.round((quizScore / (quizIndex + 1)) * 100);
      scoreLabel.textContent = `Pontszám: ${quizScore} / ${quizIndex + 1} (${curPct}%)`;
    });

    document.getElementById('quiz-next-btn').addEventListener('click', () => {
      quizIndex++;
      quizAnswered = false;
      renderQuiz();
    });
  }

  document.getElementById('quiz-group-select').addEventListener('change', startQuiz);
  document.getElementById('quiz-restart-btn').addEventListener('click', startQuiz);

  // --- Init ---
  populateNavigationAndSelects();
  updateProgressUI();
  renderTopics();
  buildFlashcardDeck();
  startQuiz();
})();
