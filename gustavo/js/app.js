import { WORLDS as BASE_WORLDS, CHALLENGES as BASE_CHALLENGES, STICKERS } from './challenges.js?v=4';
import { OLYMPIAD_WORLDS, OLYMPIAD_CHALLENGES } from './olympiad-official.js?v=4';
import { HARD_WORLDS, HARD_CHALLENGES } from './hard-challenges.js?v=4';
import { generateRandomChallenge } from './generator.js?v=4';
import { sound } from './audio.js';
import { recordAuditEvent, loadLocalAuditEvents, fetchAuditSummary } from './audit-store.js?v=4';
import { initAccessGate } from './gate.js?v=4';
import { registerAutoUpdateSW } from './push.js?v=4';

const WORLDS = [...OLYMPIAD_WORLDS, ...BASE_WORLDS, ...HARD_WORLDS];
const CHALLENGES = [...OLYMPIAD_CHALLENGES, ...BASE_CHALLENGES, ...HARD_CHALLENGES];
const CHALLENGE_MAP = new Map(CHALLENGES.map((c, idx) => [c.id, { ch: c, idx }]));

// Ordem alternada (round-robin) entre Olimpíadas Oficiais, Desafios Difíceis, Vasco, Roblox, Espelhos e Robô Bit
const ALTERNATE_WORLD_PRIORITY = [
  'of_obmep_m2',
  'd_vasco_mat',
  'of_oba_2026',
  'd_roblox_logica',
  'd_espelhos_pro',
  'of_obict_2026',
  'd_robo_pro',
  'of_oba_2025_2023',
  'd_logica_enigmas',
  'vasco_historia',
  'd_fracoes',
  'sao_januario',
  'd_multiplicacao',
  'd_geometria',
  'd_sequencias',
  'd_tempo_dinheiro',
  'copa',
  'espaco',
  'super_olimpiada',
  'espelhos',
  'circuito_bit',
  'ilha',
  'oficina',
  'estrelas',
  'planeta',
  'enigmas',
  'lab',
  'galaxia'
];

function buildInterleavedOrder() {
  const buckets = new Map();
  for (const w of WORLDS) buckets.set(w.id, []);
  for (const c of CHALLENGES) {
    if (!buckets.has(c.worldId)) buckets.set(c.worldId, []);
    buckets.get(c.worldId).push(c.id);
  }
  const orderedWorldIds = [
    ...ALTERNATE_WORLD_PRIORITY.filter((id) => buckets.has(id)),
    ...Array.from(buckets.keys()).filter((id) => !ALTERNATE_WORLD_PRIORITY.includes(id))
  ];
  const result = [];
  let round = 0;
  let added = true;
  while (added) {
    added = false;
    for (const wid of orderedWorldIds) {
      const list = buckets.get(wid);
      if (list && round < list.length) {
        result.push(list[round]);
        added = true;
      }
    }
    round++;
  }
  return result;
}

const PLAY_ORDER = buildInterleavedOrder();
const PLAY_ORDER_INDEX = new Map(PLAY_ORDER.map((id, idx) => [id, idx]));

const STORAGE_KEY = 'mundo_do_gustavo_v1';
const BASE_HISTORICAL_DONE = 0;
// Gustavo começa sua trilha do zero!
const BASE_COMPLETED_IDS = [];

const defaultState = {
  completed: {}, // { challengeId: stars (1..3) }
  missed: {}, // { challengeId: missCount }
  missQueue: [], // FIFO: questões erradas vão para o final da fila
  lastShown: {}, // { challengeId: { answerPos: number, wrongIds: string[] } }
  totalStars: 0,
  solvedCount: null,
  freeMode: true,
  soundEnabled: true
};

const expandedWorlds = new Set();

let state = loadState();
let currentChallenge = null;
let attempts = 0;
let pendingSkipTimer = null;

// DOM Elements
const views = {
  map: document.getElementById('map-view'),
  challenge: document.getElementById('challenge-view'),
  album: document.getElementById('album-view')
};

const btnHome = document.getElementById('btn-home');
const btnAlbum = document.getElementById('btn-album');
const btnSound = document.getElementById('btn-sound');
const btnPlayNext = document.getElementById('btn-play-next');
const btnInfinite = document.getElementById('btn-infinite');
const btnUnlockAll = document.getElementById('btn-unlock-all');
const hudStars = document.getElementById('hud-stars');
const hudDone = document.getElementById('hud-done');
const heroSubtitle = document.getElementById('hero-subtitle');
const worldsContainer = document.getElementById('worlds-container');
const albumGrid = document.getElementById('album-grid');

// Challenge DOM
const challengeWorldBadge = document.getElementById('challenge-world-badge');
const challengeNumber = document.getElementById('challenge-number');
const challengeTypeTag = document.getElementById('challenge-type-tag');
const challengeTitle = document.getElementById('challenge-title');
const challengeVisual = document.getElementById('challenge-visual');
const challengePrompt = document.getElementById('challenge-prompt');
const challengeInteraction = document.getElementById('challenge-interaction');
const btnHint = document.getElementById('btn-hint');
const feedbackBox = document.getElementById('feedback-box');
const feedbackText = document.getElementById('feedback-text');

// Modal DOM
const victoryModal = document.getElementById('victory-modal');
const victoryStars = document.getElementById('victory-stars');
const victoryMessage = document.getElementById('victory-message');
const victoryCuriosity = document.getElementById('victory-curiosity');
const btnModalMap = document.getElementById('btn-modal-map');
const btnModalNext = document.getElementById('btn-modal-next');
const confettiLayer = document.getElementById('confetti-layer');

function loadState() {
  const baseCompleted = {};
  BASE_COMPLETED_IDS.forEach((id) => {
    baseCompleted[id] = 3;
  });
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState, completed: baseCompleted, missQueue: [] };
    const parsed = JSON.parse(raw);
    const completed = { ...baseCompleted, ...(parsed.completed || {}) };
    const missed = parsed.missed || {};
    let missQueue = Array.isArray(parsed.missQueue) ? parsed.missQueue.filter((id) => !completed[id]) : [];
    // Migrar eventuais questões em state.missed que ainda não estejam na fila
    Object.keys(missed).forEach((id) => {
      if (!completed[id] && !missQueue.includes(id)) {
        missQueue.push(id);
      }
    });
    return {
      ...defaultState,
      ...parsed,
      completed,
      missed,
      missQueue
    };
  } catch {
    return { ...defaultState, completed: baseCompleted, missQueue: [] };
  }
}

function saveState() {
  state.totalStars = Object.values(state.completed).reduce((a, b) => a + b, 0);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors in private mode
  }
  updateHud();
}

function getDoneCount() {
  if (typeof state.solvedCount === 'number' && !Number.isNaN(state.solvedCount)) {
    return state.solvedCount;
  }
  const localHits = loadLocalAuditEvents().filter((e) => e.result === 'correct').length;
  const completedKeys = Object.keys(state.completed || {}).length;
  return Math.max(BASE_HISTORICAL_DONE, localHits, completedKeys);
}

function updateHud() {
  const done = getDoneCount();
  hudStars.textContent = String(state.totalStars);
  if (hudDone) hudDone.textContent = String(done);
  if (heroSubtitle) {
    heroSubtitle.textContent = `Você já fez ${done} questões! Próxima missão: #${done + 1}`;
  }
  sound.enabled = state.soundEnabled;
  btnSound.textContent = state.soundEnabled ? '🔊' : '🔇';
  btnUnlockAll.classList.toggle('active-mode', state.freeMode);
  btnUnlockAll.textContent = state.freeMode ? '🔓 Modo Livre: Ligado' : '🔓 Modo Livre';
}

function sendAuditEvent(ch, result, chosenOption = '', starsEarned = 0, serialNumber = 0) {
  if (!ch) return;
  recordAuditEvent({
    challengeId: ch.id,
    title: ch.title,
    worldId: ch.worldId,
    tag: ch.tag,
    result,
    chosenOption,
    starsEarned,
    serialNumber
  });
}

function clearPendingSkip() {
  if (pendingSkipTimer) {
    clearTimeout(pendingSkipTimer);
    pendingSkipTimer = null;
  }
}

function showView(name) {
  clearPendingSkip();
  Object.entries(views).forEach(([key, el]) => {
    el.classList.toggle('active', key === name);
  });
  btnHome.classList.toggle('hidden', name === 'map');
  if (name === 'map') renderMap();
  if (name === 'album') renderAlbum();
}

function isChallengeUnlocked(index) {
  if (state.freeMode || index === 0) return true;
  const prevId = CHALLENGES[index - 1].id;
  return Boolean(state.completed[prevId]);
}

function pushToEndOfQueue(challengeId) {
  state.missed[challengeId] = (state.missed[challengeId] || 0) + 1;
  if (!Array.isArray(state.missQueue)) state.missQueue = [];
  state.missQueue = state.missQueue.filter((id) => id !== challengeId);
  state.missQueue.push(challengeId);
  saveState();
}

function getOrderedPendingIds() {
  const missSet = new Set((state.missQueue || []).filter((id) => !state.completed[id] && CHALLENGE_MAP.has(id)));
  const fresh = [];
  for (const id of PLAY_ORDER) {
    if (!state.completed[id] && !missSet.has(id)) {
      fresh.push(id);
    }
  }
  const queued = (state.missQueue || []).filter((id) => !state.completed[id] && CHALLENGE_MAP.has(id));
  return [...fresh, ...queued];
}

function getNextChallengeIndex() {
  const ordered = getOrderedPendingIds();
  if (!ordered.length) return -1;
  const entry = CHALLENGE_MAP.get(ordered[0]);
  return entry ? entry.idx : -1;
}

function getNextChallengeAfter(currentId) {
  const startPos = PLAY_ORDER_INDEX.has(currentId) ? PLAY_ORDER_INDEX.get(currentId) : -1;
  const total = PLAY_ORDER.length;
  const missSet = new Set((state.missQueue || []).filter((id) => !state.completed[id]));

  // 1. Procura a próxima questão nova na ordem alternada (round-robin entre todos os mundos)
  if (startPos !== -1) {
    for (let offset = 1; offset < total; offset++) {
      const id = PLAY_ORDER[(startPos + offset) % total];
      if (!state.completed[id] && !missSet.has(id)) return id;
    }
  } else {
    for (const id of PLAY_ORDER) {
      if (!state.completed[id] && !missSet.has(id)) return id;
    }
  }

  // 2. Quando todas as novas acabarem, segue estritamente a ordem FIFO da fila de erros
  const queued = (state.missQueue || []).filter((id) => !state.completed[id] && CHALLENGE_MAP.has(id));
  const nextDifferent = queued.find((id) => id !== currentId);
  if (nextDifferent) return nextDifferent;
  if (queued.length) return queued[0];

  return null;
}

function renderMap() {
  worldsContainer.innerHTML = '';
  const missOrder = new Map();
  (state.missQueue || []).forEach((id, i) => missOrder.set(id, i));

  WORLDS.forEach((world) => {
    const worldChallenges = CHALLENGES.filter((c) => c.worldId === world.id);
    const pendingRaw = worldChallenges.filter((c) => !state.completed[c.id]);
    // Coloca questões erradas no final da fila deste mundo, na ordem FIFO
    const pendingChallenges = [...pendingRaw].sort((a, b) => {
      const aMissed = missOrder.has(a.id);
      const bMissed = missOrder.has(b.id);
      if (aMissed !== bMissed) return aMissed ? 1 : -1;
      if (aMissed && bMissed) return missOrder.get(a.id) - missOrder.get(b.id);
      return 0;
    });

    const doneCount = worldChallenges.length - pendingChallenges.length;
    const allDone = pendingChallenges.length === 0;
    const isExpanded = expandedWorlds.has(world.id);
    const PAGE_LIMIT = 12;
    const visiblePending = isExpanded ? pendingChallenges : pendingChallenges.slice(0, PAGE_LIMIT);
    const hiddenCount = pendingChallenges.length - visiblePending.length;

    const card = document.createElement('section');
    card.className = 'world-card';
    card.innerHTML = `
      <div class="world-header">
        <div class="world-title">
          <span>${world.icon}</span>
          <span>${world.name}</span>
        </div>
        <span class="world-progress">${allDone ? `🏆 Concluído (${doneCount}/${worldChallenges.length})` : `${doneCount}/${worldChallenges.length} completos`}</span>
      </div>
      ${allDone ? '<p style="margin:8px 0 0;color:var(--muted,#64748b);font-size:0.9rem;">✅ Todas as fases deste mundo já foram concluídas!</p>' : '<div class="nodes-grid"></div>'}
    `;

    const grid = card.querySelector('.nodes-grid');
    if (grid) {
      visiblePending.forEach((ch) => {
        const entry = CHALLENGE_MAP.get(ch.id);
        const globalIdx = entry ? entry.idx : 0;
        const unlocked = isChallengeUnlocked(globalIdx);
        const isMissed = missOrder.has(ch.id) || Boolean(state.missed[ch.id]);

        const btn = document.createElement('button');
        btn.className = 'node-btn';
        if (isMissed) btn.classList.add('missed');
        else if (unlocked) btn.classList.add('unlocked');
        btn.disabled = !unlocked;

        const starsText = isMissed
          ? '🔄 Final da fila'
          : unlocked
          ? 'Jogar!'
          : '🔒';
        btn.innerHTML = `
          <span class="node-icon">${ch.icon}</span>
          <span class="node-name">${globalIdx + 1}. ${ch.title}</span>
          <span class="node-stars">${starsText}</span>
        `;
        btn.addEventListener('click', () => {
          sound.pop();
          openChallenge(ch.id);
        });
        grid.appendChild(btn);
      });

      if (hiddenCount > 0 || (isExpanded && pendingChallenges.length > PAGE_LIMIT)) {
        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'btn-ghost';
        toggleBtn.style.marginTop = '12px';
        toggleBtn.style.width = '100%';
        toggleBtn.textContent = isExpanded
          ? '🔼 Mostrar menos fases'
          : `➕ Ver mais ${hiddenCount} fases deste mundo`;
        toggleBtn.addEventListener('click', () => {
          sound.pop();
          if (isExpanded) expandedWorlds.delete(world.id);
          else expandedWorlds.add(world.id);
          renderMap();
        });
        card.appendChild(toggleBtn);
      }
    }

    worldsContainer.appendChild(card);
  });
}

function renderAlbum() {
  albumGrid.innerHTML = '';
  STICKERS.forEach((st) => {
    const unlocked = st.condition(state);
    const card = document.createElement('div');
    card.className = `sticker-card ${unlocked ? '' : 'locked'}`;
    card.innerHTML = `
      <div class="sticker-emoji">${unlocked ? st.emoji : '❓'}</div>
      <div class="sticker-title">${st.title}</div>
      <div class="sticker-desc">${st.desc}</div>
    `;
    albumGrid.appendChild(card);
  });
}

function openChallenge(challengeId) {
  if (state.completed[challengeId]) {
    showView('map');
    return;
  }
  clearPendingSkip();
  const idx = CHALLENGES.findIndex((c) => c.id === challengeId);
  if (idx === -1) return;
  currentChallenge = CHALLENGES[idx];
  attempts = 0;

  const world = WORLDS.find((w) => w.id === currentChallenge.worldId);
  const nextSerial = getDoneCount() + 1;
  challengeWorldBadge.textContent = `${world.icon} ${world.name}`;
  challengeNumber.textContent = `Questão #${nextSerial} • ${idx + 1}/${CHALLENGES.length}`;
  challengeTypeTag.textContent = currentChallenge.tag;
  challengeTitle.textContent = `${currentChallenge.icon} ${currentChallenge.title}`;
  challengeVisual.innerHTML = currentChallenge.visualSvg();
  challengePrompt.textContent = currentChallenge.prompt;

  feedbackBox.classList.add('hidden');
  feedbackText.textContent = '';

  renderInteraction(currentChallenge);
  showView('challenge');
}

function openInfiniteChallenge() {
  clearPendingSkip();
  currentChallenge = generateRandomChallenge();
  attempts = 0;

  const nextSerial = getDoneCount() + 1;
  challengeWorldBadge.textContent = '⚡ Missão Infinita';
  challengeNumber.textContent = `Questão #${nextSerial} • Infinito`;
  challengeTypeTag.textContent = currentChallenge.tag;
  challengeTitle.textContent = `${currentChallenge.icon} ${currentChallenge.title}`;
  challengeVisual.innerHTML = currentChallenge.visualSvg();
  challengePrompt.textContent = currentChallenge.prompt;

  feedbackBox.classList.add('hidden');
  feedbackText.textContent = '';

  renderInteraction(currentChallenge);
  showView('challenge');
}

function showHint(text) {
  feedbackText.textContent = text;
  feedbackBox.classList.remove('hidden');
}

function renderInteraction(ch) {
  challengeInteraction.innerHTML = '';
  if (ch.type === 'choice') {
    renderChoiceInteraction(ch);
  } else if (ch.type === 'robot-grid') {
    renderRobotInteraction(ch);
  } else if (ch.type === 'symmetry-grid') {
    renderSymmetryInteraction(ch);
  }
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildChoicesForChallenge(ch) {
  const correct = ch.choices.find((c) => c.id === ch.answer);
  if (!state.lastShown) state.lastShown = {};
  const prev = state.lastShown[ch.id] || null;

  let wrongList;
  if (Array.isArray(ch.distractorPool) && ch.distractorPool.length >= 3) {
    const pool = ch.distractorPool.filter((c) => c.id !== ch.answer);
    const fresh = prev ? pool.filter((c) => !prev.wrongIds.includes(c.id)) : pool;
    const picked = shuffleArray(fresh).slice(0, 3);
    if (picked.length < 3) {
      const pickedIds = new Set(picked.map((c) => c.id));
      const rest = shuffleArray(pool.filter((c) => !pickedIds.has(c.id)));
      picked.push(...rest.slice(0, 3 - picked.length));
    }
    wrongList = picked;
  } else {
    wrongList = shuffleArray(ch.choices.filter((c) => c.id !== ch.answer));
  }

  const shuffledWrongs = shuffleArray(wrongList);
  const validPositions = [0, 1, 2, 3].filter((p) => !prev || p !== prev.answerPos);
  const targetPos = validPositions[Math.floor(Math.random() * validPositions.length)];

  const result = [...shuffledWrongs];
  result.splice(targetPos, 0, correct);

  state.lastShown[ch.id] = {
    answerPos: targetPos,
    wrongIds: wrongList.map((c) => c.id)
  };
  saveState();

  return result;
}

function renderChoiceInteraction(ch) {
  const grid = document.createElement('div');
  grid.className = 'choices-grid';
  const renderedChoices = buildChoicesForChallenge(ch);
  let locked = false;

  renderedChoices.forEach((choice) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = `
      ${choice.svg ? choice.svg : `<span style="font-size:2rem">${choice.emoji || ''}</span>`}
      <span>${choice.label}</span>
    `;
    btn.addEventListener('click', () => {
      if (locked) return;
      if (choice.id === ch.answer) {
        locked = true;
        btn.classList.add('correct');
        completeCurrentChallenge(choice.label);
      } else {
        locked = true;
        sound.nudge();
        btn.classList.add('wrong');
        grid.querySelectorAll('.choice-btn').forEach((b) => {
          b.disabled = true;
        });

        sendAuditEvent(ch, 'wrong', choice.label, 0);

        if (ch.worldId === 'infinito') {
          showHint('Ops! Vamos tentar outro desafio novinho em folha! ⚡');
          pendingSkipTimer = setTimeout(() => {
            pendingSkipTimer = null;
            openInfiniteChallenge();
          }, 1900);
        } else {
          pushToEndOfQueue(ch.id);
          showHint('Ops! Essa questão foi para o final da fila! Vamos para o próximo desafio agora... 🔄');

          const nextId = getNextChallengeAfter(ch.id);
          pendingSkipTimer = setTimeout(() => {
            pendingSkipTimer = null;
            if (nextId) {
              openChallenge(nextId);
            } else {
              showView('map');
            }
          }, 1900);
        }
      }
    });
    grid.appendChild(btn);
  });

  challengeInteraction.appendChild(grid);
}

function renderRobotInteraction(ch) {
  const wrapper = document.createElement('div');
  wrapper.className = 'robot-wrapper';

  const grid = document.createElement('div');
  grid.className = 'robot-grid';
  grid.style.gridTemplateColumns = `repeat(${ch.gridSize}, 1fr)`;

  const queue = [];
  let running = false;

  const isWall = (r, c) => ch.walls.some(([wr, wc]) => wr === r && wc === c);

  function drawGrid(botPos, visitedSet = new Set()) {
    grid.innerHTML = '';
    for (let r = 0; r < ch.gridSize; r++) {
      for (let c = 0; c < ch.gridSize; c++) {
        const cell = document.createElement('div');
        cell.className = 'robot-cell';
        const key = `${r},${c}`;
        if (isWall(r, c)) {
          cell.classList.add('wall');
          cell.textContent = '🪨';
        } else if (botPos[0] === r && botPos[1] === c) {
          cell.textContent = '🤖';
        } else if (ch.goal[0] === r && ch.goal[1] === c) {
          cell.textContent = '⭐';
        } else if (visitedSet.has(key)) {
          cell.classList.add('visited');
          cell.textContent = '•';
        }
        grid.appendChild(cell);
      }
    }
  }

  const queueBox = document.createElement('div');
  queueBox.className = 'program-queue';
  const updateQueueUi = () => {
    const arrows = { up: '⬆️', right: '➡️', down: '⬇️', left: '⬅️' };
    queueBox.innerHTML = queue.length
      ? queue.map((d) => `<span>${arrows[d]}</span>`).join('')
      : '<span style="font-size:0.9rem;color:#64748b;font-weight:700">Toque nas setas para programar o Bit...</span>';
  };

  const controls = document.createElement('div');
  controls.className = 'robot-controls';
  const dirs = [
    { id: 'up', icon: '⬆️', dr: -1, dc: 0 },
    { id: 'down', icon: '⬇️', dr: 1, dc: 0 },
    { id: 'left', icon: '⬅️', dr: 0, dc: -1 },
    { id: 'right', icon: '➡️', dr: 0, dc: 1 }
  ];

  dirs.forEach((d) => {
    const b = document.createElement('button');
    b.className = 'dir-btn';
    b.textContent = d.icon;
    b.addEventListener('click', () => {
      if (running || queue.length >= 24) return;
      sound.pop();
      queue.push(d.id);
      updateQueueUi();
    });
    controls.appendChild(b);
  });

  const actions = document.createElement('div');
  actions.className = 'robot-actions';

  const btnClear = document.createElement('button');
  btnClear.className = 'btn-secondary';
  btnClear.textContent = '🧹 Limpar';
  btnClear.addEventListener('click', () => {
    if (running) return;
    sound.pop();
    queue.length = 0;
    updateQueueUi();
    drawGrid([...ch.start]);
  });

  const btnRun = document.createElement('button');
  btnRun.className = 'btn-primary';
  btnRun.textContent = '▶️ Testar!';
  btnRun.addEventListener('click', async () => {
    if (running || queue.length === 0) return;
    running = true;
    let pos = [...ch.start];
    const visited = new Set([`${pos[0]},${pos[1]}`]);
    drawGrid(pos, visited);

    let hitObstacle = false;
    for (const stepDir of queue) {
      await new Promise((res) => setTimeout(res, 280));
      const dirObj = dirs.find((d) => d.id === stepDir);
      const nr = pos[0] + dirObj.dr;
      const nc = pos[1] + dirObj.dc;
      if (nr < 0 || nr >= ch.gridSize || nc < 0 || nc >= ch.gridSize || isWall(nr, nc)) {
        hitObstacle = true;
        break;
      }
      pos = [nr, nc];
      visited.add(`${nr},${nc}`);
      sound.step();
      drawGrid(pos, visited);
      if (pos[0] === ch.goal[0] && pos[1] === ch.goal[1]) {
        running = false;
        completeCurrentChallenge();
        return;
      }
    }

    running = false;
    attempts++;
    sound.nudge();
    sendAuditEvent(ch, 'wrong', hitObstacle ? 'Bateu no obstáculo' : 'Não chegou na estrela', 0);
    if (ch.worldId === 'infinito') {
      showHint('Ops! Vamos tentar outro desafio novinho em folha! ⚡');
      pendingSkipTimer = setTimeout(() => {
        pendingSkipTimer = null;
        openInfiniteChallenge();
      }, 1900);
    } else {
      btnRun.disabled = true;
      pushToEndOfQueue(ch.id);
      showHint(
        hitObstacle
          ? 'Ops! O Bit bateu em uma pedra — essa questão foi para o final da fila! Indo para a próxima... 🔄'
          : 'Quase! Não chegou na estrela ⭐ — essa questão foi para o final da fila! Indo para a próxima... 🔄'
      );
      const nextId = getNextChallengeAfter(ch.id);
      pendingSkipTimer = setTimeout(() => {
        pendingSkipTimer = null;
        if (nextId) openChallenge(nextId);
        else showView('map');
      }, 2100);
    }
  });

  actions.appendChild(btnClear);
  actions.appendChild(btnRun);

  drawGrid([...ch.start]);
  updateQueueUi();
  wrapper.appendChild(grid);
  wrapper.appendChild(queueBox);
  wrapper.appendChild(controls);
  wrapper.appendChild(actions);
  challengeInteraction.appendChild(wrapper);
}

function renderSymmetryInteraction(ch) {
  const wrapper = document.createElement('div');
  wrapper.className = 'symmetry-wrapper';

  const rows = ch.leftPattern.length;
  const userRight = ch.leftPattern.map(() => [0, 0]);

  const board = document.createElement('div');
  board.className = 'symmetry-board';
  board.style.gridTemplateColumns = 'repeat(4, 1fr)';

  function drawBoard() {
    board.innerHTML = '';
    for (let r = 0; r < rows; r++) {
      // Left 2 fixed cells
      for (let c = 0; c < 2; c++) {
        const cell = document.createElement('button');
        cell.className = 'sym-cell fixed';
        if (ch.leftPattern[r][c] === 1) cell.classList.add('filled');
        if (c === 1) cell.classList.add('mirror-axis');
        cell.disabled = true;
        board.appendChild(cell);
      }
      // Right 2 interactive cells
      for (let c = 0; c < 2; c++) {
        const cell = document.createElement('button');
        cell.className = 'sym-cell';
        if (userRight[r][c] === 1) cell.classList.add('filled');
        cell.addEventListener('click', () => {
          sound.pop();
          userRight[r][c] = userRight[r][c] ? 0 : 1;
          drawBoard();
        });
        board.appendChild(cell);
      }
    }
  }

  const btnCheck = document.createElement('button');
  btnCheck.className = 'btn-primary';
  btnCheck.textContent = '✨ Conferir Espelho!';
  btnCheck.addEventListener('click', () => {
    let ok = true;
    for (let r = 0; r < rows; r++) {
      // Mirror of left [a, b] is right [b, a]
      if (userRight[r][0] !== ch.leftPattern[r][1] || userRight[r][1] !== ch.leftPattern[r][0]) {
        ok = false;
        break;
      }
    }
    if (ok) {
      completeCurrentChallenge('Simetria completa');
    } else {
      attempts++;
      sound.nudge();
      sendAuditEvent(ch, 'wrong', 'Simetria incompleta', 0);
      if (ch.worldId === 'infinito') {
        showHint('Ops! Vamos tentar outro desafio novinho em folha! ⚡');
        pendingSkipTimer = setTimeout(() => {
          pendingSkipTimer = null;
          openInfiniteChallenge();
        }, 1900);
      } else {
        btnCheck.disabled = true;
        pushToEndOfQueue(ch.id);
        showHint('Ops! Faltou espelhar certinho — essa questão foi para o final da fila! Indo para a próxima... 🔄');
        const nextId = getNextChallengeAfter(ch.id);
        pendingSkipTimer = setTimeout(() => {
          pendingSkipTimer = null;
          if (nextId) openChallenge(nextId);
          else showView('map');
        }, 2100);
      }
    }
  });

  drawBoard();
  wrapper.appendChild(board);
  wrapper.appendChild(btnCheck);
  challengeInteraction.appendChild(wrapper);
}

function launchConfetti() {
  confettiLayer.innerHTML = '';
  const colors = ['#4f46e5', '#10b981', '#facc15', '#ec4899', '#06b6d4'];
  for (let i = 0; i < 28; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.3}s`;
    confettiLayer.appendChild(piece);
  }
}

function completeCurrentChallenge(chosenOption = '') {
  sound.win();
  const missCount = state.missed[currentChallenge.id] || 0;
  delete state.missed[currentChallenge.id];
  if (Array.isArray(state.missQueue)) {
    state.missQueue = state.missQueue.filter((id) => id !== currentChallenge.id);
  }
  if (state.lastShown) delete state.lastShown[currentChallenge.id];
  const totalTries = attempts + missCount;
  const earnedStars = totalTries === 0 ? 3 : totalTries === 1 ? 2 : 1;
  const prevStars = state.completed[currentChallenge.id] || 0;
  state.completed[currentChallenge.id] = Math.max(prevStars, earnedStars);
  const nextSerial = getDoneCount() + 1;
  state.solvedCount = nextSerial;
  saveState();
  sendAuditEvent(currentChallenge, 'correct', chosenOption || 'Concluído', earnedStars, nextSerial);

  victoryStars.textContent = '⭐'.repeat(earnedStars);
  victoryMessage.textContent =
    earnedStars === 3
      ? 'De primeira! Você é um gênio explorador!'
      : 'Muito bem! Você voltou e conseguiu!';
  victoryCuriosity.textContent = currentChallenge.curiosity;

  if (currentChallenge.worldId === 'infinito') {
    btnModalNext.classList.remove('hidden');
    btnModalNext.dataset.nextId = '__infinite__';
  } else {
    const nextId = getNextChallengeAfter(currentChallenge.id);
    btnModalNext.classList.remove('hidden');
    btnModalNext.dataset.nextId = nextId || '__infinite__';
  }

  launchConfetti();
  victoryModal.classList.remove('hidden');
}

// Event Listeners
btnHome.addEventListener('click', () => {
  sound.pop();
  showView('map');
});

btnAlbum.addEventListener('click', () => {
  sound.pop();
  showView('album');
});

btnSound.addEventListener('click', () => {
  state.soundEnabled = !state.soundEnabled;
  saveState();
  if (state.soundEnabled) sound.pop();
});

btnPlayNext.addEventListener('click', () => {
  sound.pop();
  const nextIdx = getNextChallengeIndex();
  if (nextIdx === -1) {
    openInfiniteChallenge();
    return;
  }
  openChallenge(CHALLENGES[nextIdx].id);
});

if (btnInfinite) {
  btnInfinite.addEventListener('click', () => {
    sound.pop();
    openInfiniteChallenge();
  });
}

btnUnlockAll.addEventListener('click', () => {
  sound.pop();
  state.freeMode = !state.freeMode;
  saveState();
  renderMap();
});

btnHint.addEventListener('click', () => {
  sound.pop();
  if (currentChallenge) showHint(currentChallenge.hint);
});

btnModalMap.addEventListener('click', () => {
  sound.pop();
  victoryModal.classList.add('hidden');
  showView('map');
});

btnModalNext.addEventListener('click', () => {
  sound.pop();
  victoryModal.classList.add('hidden');
  const nextId = btnModalNext.dataset.nextId;
  if (nextId === '__infinite__') {
    openInfiniteChallenge();
  } else if (nextId) {
    openChallenge(nextId);
  } else {
    showView('map');
  }
});

// Register Service Worker with auto-update on open / resume
registerAutoUpdateSW();

// Init with tablet access gate
const appShell = document.getElementById('app');
initAccessGate(() => {
  if (appShell) appShell.classList.remove('hidden');
  updateHud();
  renderMap();

  fetchAuditSummary()
    .then((summary) => {
      const questions = (summary && summary.allTime && summary.allTime.questions) || [];
      let changed = false;
      questions.forEach((q) => {
        if (q.hits > 0 && q.challengeId && !state.completed[q.challengeId]) {
          state.completed[q.challengeId] = 3;
          if (state.missed[q.challengeId]) delete state.missed[q.challengeId];
          if (Array.isArray(state.missQueue)) {
            state.missQueue = state.missQueue.filter((id) => id !== q.challengeId);
          }
          changed = true;
        }
      });
      if (changed) {
        saveState();
        updateHud();
        renderMap();
      }
    })
    .catch(() => {});
});
