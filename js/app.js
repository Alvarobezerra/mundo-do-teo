import { WORLDS, CHALLENGES, STICKERS } from './challenges.js?v=4';
import { sound } from './audio.js';

const STORAGE_KEY = 'mundo_do_teo_v2';

const defaultState = {
  completed: {}, // { challengeId: stars (1..3) }
  totalStars: 0,
  freeMode: true,
  soundEnabled: true
};

let state = loadState();
let currentChallenge = null;
let attempts = 0;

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
const btnUnlockAll = document.getElementById('btn-unlock-all');
const hudStars = document.getElementById('hud-stars');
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
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    return { ...defaultState };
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

function updateHud() {
  hudStars.textContent = String(state.totalStars);
  sound.enabled = state.soundEnabled;
  btnSound.textContent = state.soundEnabled ? '🔊' : '🔇';
  btnUnlockAll.classList.toggle('active-mode', state.freeMode);
  btnUnlockAll.textContent = state.freeMode ? '🔓 Modo Livre: Ligado' : '🔓 Modo Livre';
}

function showView(name) {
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

function getNextChallengeIndex() {
  const idx = CHALLENGES.findIndex((c) => !state.completed[c.id]);
  return idx === -1 ? 0 : idx;
}

function renderMap() {
  worldsContainer.innerHTML = '';

  WORLDS.forEach((world) => {
    const worldChallenges = CHALLENGES.filter((c) => c.worldId === world.id);
    const doneCount = worldChallenges.filter((c) => state.completed[c.id]).length;

    const card = document.createElement('section');
    card.className = 'world-card';
    card.innerHTML = `
      <div class="world-header">
        <div class="world-title">
          <span>${world.icon}</span>
          <span>${world.name}</span>
        </div>
        <span class="world-progress">${doneCount}/${worldChallenges.length} completos</span>
      </div>
      <div class="nodes-grid"></div>
    `;

    const grid = card.querySelector('.nodes-grid');
    worldChallenges.forEach((ch) => {
      const globalIdx = CHALLENGES.findIndex((item) => item.id === ch.id);
      const unlocked = isChallengeUnlocked(globalIdx);
      const stars = state.completed[ch.id] || 0;

      const btn = document.createElement('button');
      btn.className = 'node-btn';
      if (stars > 0) btn.classList.add('completed');
      else if (unlocked) btn.classList.add('unlocked');
      btn.disabled = !unlocked;

      const starsText = stars > 0 ? '⭐'.repeat(stars) : unlocked ? 'Jogar!' : '🔒';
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
  const idx = CHALLENGES.findIndex((c) => c.id === challengeId);
  if (idx === -1) return;
  currentChallenge = CHALLENGES[idx];
  attempts = 0;

  const world = WORLDS.find((w) => w.id === currentChallenge.worldId);
  challengeWorldBadge.textContent = `${world.icon} ${world.name}`;
  challengeNumber.textContent = `Desafio ${idx + 1} de ${CHALLENGES.length}`;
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

function renderChoiceInteraction(ch) {
  const grid = document.createElement('div');
  grid.className = 'choices-grid';

  ch.choices.forEach((choice) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.innerHTML = `
      ${choice.svg ? choice.svg : `<span style="font-size:2rem">${choice.emoji || ''}</span>`}
      <span>${choice.label}</span>
    `;
    btn.addEventListener('click', () => {
      if (choice.id === ch.answer) {
        btn.classList.add('correct');
        completeCurrentChallenge();
      } else {
        attempts++;
        sound.nudge();
        btn.classList.remove('wrong');
        void btn.offsetWidth;
        btn.classList.add('wrong');
        showHint(`Quase lá! ${ch.hint}`);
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
      if (running || queue.length >= 14) return;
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
    showHint(
      hitObstacle
        ? 'Ops! O Bit bateu em uma pedra ou saiu do caminho. Clique em Limpar e tente outra rota!'
        : 'Quase! Faltou chegar na estrelinha ⭐. Ajuste os passos e tente de novo!'
    );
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
      completeCurrentChallenge();
    } else {
      attempts++;
      sound.nudge();
      showHint(ch.hint);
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

function completeCurrentChallenge() {
  sound.win();
  const earnedStars = attempts === 0 ? 3 : attempts === 1 ? 2 : 1;
  const prevStars = state.completed[currentChallenge.id] || 0;
  state.completed[currentChallenge.id] = Math.max(prevStars, earnedStars);
  saveState();

  victoryStars.textContent = '⭐'.repeat(earnedStars);
  victoryMessage.textContent =
    earnedStars === 3
      ? 'De primeira! Você é um gênio explorador!'
      : 'Muito bem! Você não desistiu e conseguiu!';
  victoryCuriosity.textContent = currentChallenge.curiosity;

  const idx = CHALLENGES.findIndex((c) => c.id === currentChallenge.id);
  const hasNext = idx < CHALLENGES.length - 1;
  btnModalNext.classList.toggle('hidden', !hasNext);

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
  openChallenge(CHALLENGES[nextIdx].id);
});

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
  const idx = CHALLENGES.findIndex((c) => c.id === currentChallenge.id);
  if (idx + 1 < CHALLENGES.length) {
    openChallenge(CHALLENGES[idx + 1].id);
  } else {
    showView('map');
  }
});

// Register Service Worker for PWA offline support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js?v=4').catch(() => {});
  });
}

// Init
updateHud();
renderMap();
