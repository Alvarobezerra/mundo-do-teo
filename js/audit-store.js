const AUDIT_STORAGE_KEY = 'mundo_do_teo_audit_v1';

function getLocalISOTimestamp(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function getTodayDateString(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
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
    screenTimeMinutes: totalHits * 5,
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
    starsEarned: Number(payload.starsEarned || 0) || 0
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
}

export async function fetchAuditSummary() {
  try {
    const res = await fetch('./api/audit', { cache: 'no-store' });
    if (res.ok) {
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        return await res.json();
      }
    }
  } catch {
    // Fallback to localStorage on static hosting / offline
  }

  const events = loadLocalAuditEvents();
  const today = getTodayDateString();
  return {
    todayDate: today,
    today: buildAuditSummary(events, today),
    allTime: buildAuditSummary(events, null),
    source: 'local'
  };
}

export async function clearAuditEvents() {
  try {
    localStorage.removeItem(AUDIT_STORAGE_KEY);
  } catch {
    // Ignore
  }
  try {
    await fetch('./api/audit', { method: 'DELETE' });
  } catch {
    // Ignore when running statically
  }
}
