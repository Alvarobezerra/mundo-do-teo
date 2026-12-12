/**
 * Google Apps Script — Banco de Tempo (Mundo do Teo)
 *
 * Como usar:
 * 1. Crie uma planilha nova no Google Sheets (ex.: "Banco de Tempo - Teo").
 * 2. Vá em Extensões > Apps Script.
 * 3. Cole este código no editor e salve.
 * 4. Clique em Implantar > Nova implantação > Tipo: App da Web.
 *    - Executar como: Eu (seu e-mail)
 *    - Quem pode acessar: Qualquer pessoa
 * 5. Copie a URL gerada (termina em /exec) e cole no painel
 *    "Sincronização na Nuvem" em auditoria.html (ou envie no chat para fixar no código).
 */

const SHEET_NAME = 'Auditoria';
const WITHDRAWALS_SHEET_NAME = 'Saques';

const HEADERS = [
  'timestamp',
  'challengeId',
  'title',
  'worldId',
  'tag',
  'result',
  'chosenOption',
  'starsEarned',
  'serialNumber',
];

const WITHDRAWAL_HEADERS = ['timestamp', 'minutes', 'note'];

function getOrCreateSheet(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
  }
  return sheet;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function readAllEvents(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];
  const rows = sheet.getRange(2, 1, lastRow - 1, HEADERS.length).getValues();
  return rows
    .filter((r) => r[0] || r[1])
    .map((r) => ({
      timestamp: String(r[0] || ''),
      challengeId: String(r[1] || ''),
      title: String(r[2] || ''),
      worldId: String(r[3] || ''),
      tag: String(r[4] || ''),
      result: r[5] === 'correct' ? 'correct' : 'wrong',
      chosenOption: String(r[6] || ''),
      starsEarned: Number(r[7] || 0) || 0,
      serialNumber: Number(r[8] || 0) || 0,
    }));
}

function readAllWithdrawals(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];
  const rows = sheet.getRange(2, 1, lastRow - 1, WITHDRAWAL_HEADERS.length).getValues();
  return rows
    .filter((r) => r[0] || r[1])
    .map((r) => ({
      timestamp: String(r[0] || ''),
      minutes: Number(r[1] || 0) || 0,
      note: String(r[2] || ''),
    }));
}

function eventToRow(ev) {
  return [
    String(ev.timestamp || ''),
    String(ev.challengeId || ''),
    String(ev.title || ''),
    String(ev.worldId || ''),
    String(ev.tag || ''),
    ev.result === 'correct' ? 'correct' : 'wrong',
    String(ev.chosenOption || ''),
    Number(ev.starsEarned || 0) || 0,
    Number(ev.serialNumber || 0) || 0,
  ];
}

function withdrawalToRow(w) {
  return [
    String(w.timestamp || ''),
    Number(w.minutes || 0) || 0,
    String(w.note || ''),
  ];
}

function doGet(e) {
  try {
    const sheet = getOrCreateSheet(SHEET_NAME, HEADERS);
    const wSheet = getOrCreateSheet(WITHDRAWALS_SHEET_NAME, WITHDRAWAL_HEADERS);
    const events = readAllEvents(sheet);
    const withdrawals = readAllWithdrawals(wSheet).reverse();
    return jsonResponse({ ok: true, events, withdrawals });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = getOrCreateSheet(SHEET_NAME, HEADERS);
    const wSheet = getOrCreateSheet(WITHDRAWALS_SHEET_NAME, WITHDRAWAL_HEADERS);
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const body = JSON.parse(raw);
    const action = body.action || 'record';

    if (action === 'clear') {
      if (sheet.getLastRow() > 1) {
        sheet.deleteRows(2, sheet.getLastRow() - 1);
      }
      if (wSheet.getLastRow() > 1) {
        wSheet.deleteRows(2, wSheet.getLastRow() - 1);
      }
      return jsonResponse({ ok: true, cleared: true });
    }

    if (action === 'withdraw') {
      const w = body.withdrawal || body;
      const minutes = Number(w.minutes || 0) || 0;
      if (minutes <= 0) {
        return jsonResponse({ ok: false, error: 'Minutos inválidos.' });
      }
      wSheet.appendRow(withdrawalToRow(w));
      return jsonResponse({ ok: true });
    }

    if (action === 'syncBatch') {
      let added = 0;
      if (Array.isArray(body.events)) {
        const existing = readAllEvents(sheet);
        const seen = new Set(existing.map((ev) => `${ev.timestamp}|${ev.challengeId}`));
        const toInsert = body.events
          .filter((ev) => ev && !seen.has(`${ev.timestamp || ''}|${ev.challengeId || ''}`))
          .map(eventToRow);

        if (toInsert.length > 0) {
          sheet
            .getRange(sheet.getLastRow() + 1, 1, toInsert.length, HEADERS.length)
            .setValues(toInsert);
          added += toInsert.length;
        }
      }
      if (Array.isArray(body.withdrawals)) {
        const existingW = readAllWithdrawals(wSheet);
        const seenW = new Set(existingW.map((w) => `${w.timestamp}|${w.minutes}`));
        const toInsertW = body.withdrawals
          .filter((w) => w && !seenW.has(`${w.timestamp || ''}|${w.minutes || 0}`))
          .map(withdrawalToRow);

        if (toInsertW.length > 0) {
          wSheet
            .getRange(wSheet.getLastRow() + 1, 1, toInsertW.length, WITHDRAWAL_HEADERS.length)
            .setValues(toInsertW);
          added += toInsertW.length;
        }
      }
      return jsonResponse({ ok: true, added });
    }

    const ev = body.event || body;
    sheet.appendRow(eventToRow(ev));
    return jsonResponse({ ok: true });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
