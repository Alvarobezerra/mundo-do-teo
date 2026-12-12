const AUDIT_STORAGE_KEY = 'mundo_do_teo_audit_v1';
const AUDIT_CLEARED_KEY = 'mundo_do_teo_audit_cleared_v1';
const WITHDRAWALS_STORAGE_KEY = 'mundo_do_teo_withdrawals_v1';
const CLOUD_URL_STORAGE_KEY = 'mundo_do_teo_cloud_url_v1';
// Cole aqui a URL do Web App do Google Apps Script para fixar em todos os aparelhos:
const DEFAULT_CLOUD_AUDIT_URL = 'https://script.google.com/macros/s/AKfycbw-fyeWpEezmf7HdQg9JlrKfxTZkkaJcrdyIjJA0CueVygn7_G-T7nxIUtIja3g-zmOQA/exec';

function loadLocalWithdrawals() {
  try {
    const raw = localStorage.getItem(WITHDRAWALS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalWithdrawals(withdrawals) {
  try {
    localStorage.setItem(WITHDRAWALS_STORAGE_KEY, JSON.stringify(withdrawals));
  } catch {
    // Ignore
  }
}

function captureCloudUrlFromQuery() {
  try {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const cloudParam = params.get('cloud');
    if (cloudParam && cloudParam.startsWith('https://')) {
      localStorage.setItem(CLOUD_URL_STORAGE_KEY, cloudParam.trim());
    }
  } catch {
    // Ignore
  }
}

captureCloudUrlFromQuery();

export function getCloudAuditUrl() {
  try {
    const saved = localStorage.getItem(CLOUD_URL_STORAGE_KEY);
    if (saved && saved.startsWith('https://')) return saved.trim();
  } catch {
    // Ignore
  }
  return DEFAULT_CLOUD_AUDIT_URL;
}

export function setCloudAuditUrl(url) {
  const clean = String(url || '').trim();
  try {
    if (!clean) {
      localStorage.removeItem(CLOUD_URL_STORAGE_KEY);
    } else {
      localStorage.setItem(CLOUD_URL_STORAGE_KEY, clean);
    }
  } catch {
    // Ignore
  }
  return clean;
}

function postToCloud(cloudUrl, payload, keepalive = false) {
  return fetch(cloudUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    keepalive
  });
}

function getLocalISOTimestamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function getTodayDateString(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function getMonthDateString(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}`;
}

export function loadLocalAuditEvents() {
  try {
    const raw = localStorage.getItem(AUDIT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalAuditEvents(events) {
  try {
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(events));
  } catch {
    // Ignore storage quota / private mode errors
  }
}

export function buildAuditSummary(events, dateFilter = null) {
  const filtered = dateFilter
    ? events.filter((e) => String(e.timestamp || '').startsWith(dateFilter))
    : events;

  const byQuestion = {};
  let totalHits = 0;
  let totalMisses = 0;

  for (const ev of filtered) {
    const cid = ev.challengeId || 'unknown';
    if (!byQuestion[cid]) {
      byQuestion[cid] = {
        challengeId: cid,
        title: ev.title || cid,
        worldId: ev.worldId || '',
        tag: ev.tag || '',
        hits: 0,
        misses: 0,
        lastTimestamp: '',
        history: []
      };
    }
    const entry = byQuestion[cid];
    if (ev.result === 'correct') {
      entry.hits += 1;
      totalHits += 1;
    } else {
      entry.misses += 1;
      totalMisses += 1;
    }
    const ts = ev.timestamp || '';
    entry.history.push({
      timestamp: ts,
      result: ev.result || 'wrong',
      chosenOption: ev.chosenOption || ''
    });
    if (ts > entry.lastTimestamp) {
      entry.lastTimestamp = ts;
    }
  }

  const questions = Object.values(byQuestion);
  const completedCount = questions.filter((q) => q.hits > 0).length;

  return {
    totalAttempts: filtered.length,
    uniqueAttempted: questions.length,
    uniqueCompleted: completedCount,
    totalHits,
    totalMisses,
    screenTimeMinutes: Math.floor(totalHits / 10) * 30,
    hitsTowardsNext: totalHits % 10,
    questions,
    recentEvents: [...filtered].reverse()
  };
}

export function recordAuditEvent(payload) {
  const event = {
    timestamp: getLocalISOTimestamp(),
    challengeId: String(payload.challengeId || ''),
    title: String(payload.title || ''),
    worldId: String(payload.worldId || ''),
    tag: String(payload.tag || ''),
    result: payload.result === 'correct' ? 'correct' : 'wrong',
    chosenOption: String(payload.chosenOption || ''),
    starsEarned: Number(payload.starsEarned || 0) || 0,
    serialNumber: Number(payload.serialNumber || 0) || 0
  };

  const events = loadLocalAuditEvents();
  events.push(event);
  saveLocalAuditEvents(events);

  // Also send to local Python server when available
  fetch('./api/audit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).catch(() => {});

  // Also send to remote Google Apps Script cloud sync when configured
  const cloudUrl = getCloudAuditUrl();
  if (cloudUrl) {
    postToCloud(cloudUrl, { action: 'record', event }, true).catch(() => {});
  }
}

export async function recordWithdrawal({ minutes, note = '' }) {
  const mins = Math.max(0, Math.floor(Number(minutes) || 0));
  if (!mins) {
    throw new Error('Informe uma quantidade válida de minutos.');
  }

  const withdrawal = {
    timestamp: getLocalISOTimestamp(),
    minutes: mins,
    note: String(note || '').trim()
  };

  const withdrawals = loadLocalWithdrawals();
  withdrawals.push(withdrawal);
  saveLocalWithdrawals(withdrawals);

  try {
    await fetch('./api/withdrawals', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(withdrawal)
    });
  } catch {
    // Ignore when running statically
  }

  const cloudUrl = getCloudAuditUrl();
  if (cloudUrl) {
    try {
      await postToCloud(cloudUrl, { action: 'withdraw', withdrawal }, true);
    } catch {
      // Ignore offline error
    }
  }

  return withdrawal;
}

async function loadBaselineAuditEvents() {
  try {
    if (localStorage.getItem(AUDIT_CLEARED_KEY) === '1') return [];
  } catch {
    // Ignore
  }
  try {
    const res = await fetch('./audit_log.json', { cache: 'no-cache' });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

async function getMergedLocalEvents() {
  const local = loadLocalAuditEvents();
  const baseline = await loadBaselineAuditEvents();
  if (!baseline.length) return local;

  const seen = new Set(local.map((ev) => `${ev.timestamp || ''}|${ev.challengeId || ''}`));
  const merged = [...baseline.filter((ev) => ev && !seen.has(`${ev.timestamp || ''}|${ev.challengeId || ''}`)), ...local];
  merged.sort((a, b) => String(a.timestamp || '').localeCompare(String(b.timestamp || '')));
  return merged;
}

export async function syncLocalEventsToCloud() {
  const cloudUrl = getCloudAuditUrl();
  if (!cloudUrl) {
    throw new Error('URL da nuvem não configurada.');
  }
  const events = await getMergedLocalEvents();
  const withdrawals = loadLocalWithdrawals();
  const res = await postToCloud(cloudUrl, { action: 'syncBatch', events, withdrawals });
  const data = await res.json();
  if (!data || !data.ok) {
    throw new Error((data && data.error) || 'Falha ao sincronizar com a nuvem.');
  }
  return data;
}

export async function fetchAuditSummary() {
  try {
    const res = await fetch('./api/audit', { cache: 'no-store' });
    if (res.ok) {
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await res.json();
        return {
          ...data,
          withdrawals: Array.isArray(data.withdrawals) ? data.withdrawals : [],
          source: 'server'
        };
      }
    }
  } catch {
    // Fallback to cloud / localStorage on static hosting / offline
  }

  const today = getTodayDateString();
  const month = getMonthDateString();
  const cloudUrl = getCloudAuditUrl();
  if (cloudUrl) {
    try {
      const sep = cloudUrl.includes('?') ? '&' : '?';
      const res = await fetch(`${cloudUrl}${sep}action=list`, { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.events)) {
          return {
            todayDate: today,
            monthDate: month,
            today: buildAuditSummary(data.events, today),
            month: buildAuditSummary(data.events, month),
            allTime: buildAuditSummary(data.events, null),
            withdrawals: Array.isArray(data.withdrawals) ? data.withdrawals : [],
            source: 'cloud'
          };
        }
      }
    } catch {
      // Fallback to localStorage if offline or cloud unavailable
    }
  }

  const events = await getMergedLocalEvents();
  const withdrawals = [...loadLocalWithdrawals()].reverse();
  return {
    todayDate: today,
    monthDate: month,
    today: buildAuditSummary(events, today),
    month: buildAuditSummary(events, month),
    allTime: buildAuditSummary(events, null),
    withdrawals,
    source: 'local'
  };
}

export async function clearAuditEvents() {
  try {
    localStorage.removeItem(AUDIT_STORAGE_KEY);
    localStorage.removeItem(WITHDRAWALS_STORAGE_KEY);
    localStorage.setItem(AUDIT_CLEARED_KEY, '1');
  } catch {
    // Ignore
  }
  try {
    await fetch('./api/audit', { method: 'DELETE' });
  } catch {
    // Ignore when running statically
  }
  const cloudUrl = getCloudAuditUrl();
  if (cloudUrl) {
    try {
      await postToCloud(cloudUrl, { action: 'clear' });
    } catch {
      // Ignore
    }
  }
}
