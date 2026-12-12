import json
import os
import threading
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse

PORT = 8123
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
AUDIT_FILE = os.path.join(BASE_DIR, "audit_log.json")
WITHDRAWALS_FILE = os.path.join(BASE_DIR, "withdrawals.json")
LOCK = threading.Lock()


def load_json_list(path):
    if not os.path.exists(path):
        return []
    try:
        with open(path, "r", encoding="utf-8") as f:
            data = json.load(f)
            return data if isinstance(data, list) else []
    except Exception:
        return []


def save_json_list(path, items):
    with open(path, "w", encoding="utf-8") as f:
        json.dump(items, f, ensure_ascii=False, indent=2)


def load_events():
    return load_json_list(AUDIT_FILE)


def save_events(events):
    save_json_list(AUDIT_FILE, events)


def load_withdrawals():
    return load_json_list(WITHDRAWALS_FILE)


def save_withdrawals(withdrawals):
    save_json_list(WITHDRAWALS_FILE, withdrawals)


def build_summary(events, date_filter=None):
    filtered = events
    if date_filter:
        filtered = [e for e in events if str(e.get("timestamp", "")).startswith(date_filter)]

    by_question = {}
    total_hits = 0
    total_misses = 0

    for ev in filtered:
        cid = ev.get("challengeId", "unknown")
        if cid not in by_question:
            by_question[cid] = {
                "challengeId": cid,
                "title": ev.get("title", cid),
                "worldId": ev.get("worldId", ""),
                "tag": ev.get("tag", ""),
                "hits": 0,
                "misses": 0,
                "lastTimestamp": "",
                "history": [],
            }
        entry = by_question[cid]
        if ev.get("result") == "correct":
            entry["hits"] += 1
            total_hits += 1
        else:
            entry["misses"] += 1
            total_misses += 1
        ts = ev.get("timestamp", "")
        entry["history"].append({
            "timestamp": ts,
            "result": ev.get("result", "wrong"),
            "chosenOption": ev.get("chosenOption", ""),
        })
        if ts > entry["lastTimestamp"]:
            entry["lastTimestamp"] = ts

    completed_ids = [cid for cid, q in by_question.items() if q["hits"] > 0]

    return {
        "totalAttempts": len(filtered),
        "uniqueAttempted": len(by_question),
        "uniqueCompleted": len(completed_ids),
        "totalHits": total_hits,
        "totalMisses": total_misses,
        "screenTimeMinutes": (total_hits // 10) * 30,
        "hitsTowardsNext": total_hits % 10,
        "questions": list(by_question.values()),
        "recentEvents": list(reversed(filtered)),
    }


class AuditHTTPHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def _send_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/audit":
            with LOCK:
                events = load_events()
                withdrawals = load_withdrawals()
            today = datetime.now().strftime("%Y-%m-%d")
            month = datetime.now().strftime("%Y-%m")
            self._send_json(
                200,
                {
                    "todayDate": today,
                    "monthDate": month,
                    "today": build_summary(events, today),
                    "month": build_summary(events, month),
                    "allTime": build_summary(events, None),
                    "withdrawals": list(reversed(withdrawals)),
                },
            )
            return
        if parsed.path in ("/auditoria", "/banco-de-tempo"):
            self.path = "/auditoria.html"
        super().do_GET()

    def do_POST(self):
        parsed = urlparse(self.path)
        if parsed.path not in ("/api/audit", "/api/withdrawals"):
            self._send_json(404, {"error": "Not found"})
            return

        length = int(self.headers.get("Content-Length", 0))
        raw = self.rfile.read(length) if length > 0 else b"{}"
        try:
            payload = json.loads(raw.decode("utf-8"))
        except Exception:
            self._send_json(400, {"error": "Invalid JSON"})
            return

        if parsed.path == "/api/withdrawals":
            minutes = int(payload.get("minutes", 0) or 0)
            if minutes <= 0:
                self._send_json(400, {"error": "Minutes must be positive"})
                return
            withdrawal = {
                "timestamp": datetime.now().isoformat(timespec="seconds"),
                "minutes": minutes,
                "note": str(payload.get("note", "")),
            }
            with LOCK:
                withdrawals = load_withdrawals()
                withdrawals.append(withdrawal)
                save_withdrawals(withdrawals)
            self._send_json(201, {"ok": True, "withdrawal": withdrawal})
            return

        serial_num = int(payload.get("serialNumber", 0) or 0)
        with LOCK:
            events = load_events()
            event_result = "correct" if payload.get("result") == "correct" else "wrong"
            if not serial_num and event_result == "correct":
                serial_num = sum(1 for e in events if e.get("result") == "correct") + 1
            event = {
                "timestamp": datetime.now().isoformat(timespec="seconds"),
                "challengeId": str(payload.get("challengeId", "")),
                "title": str(payload.get("title", "")),
                "worldId": str(payload.get("worldId", "")),
                "tag": str(payload.get("tag", "")),
                "result": event_result,
                "chosenOption": str(payload.get("chosenOption", "")),
                "starsEarned": int(payload.get("starsEarned", 0) or 0),
                "serialNumber": serial_num,
            }
            events.append(event)
            save_events(events)

        self._send_json(201, {"ok": True, "event": event})

    def do_DELETE(self):
        parsed = urlparse(self.path)
        if parsed.path == "/api/audit":
            with LOCK:
                save_events([])
                save_withdrawals([])
            self._send_json(200, {"ok": True})
            return
        self._send_json(404, {"error": "Not found"})


if __name__ == "__main__":
    server = ThreadingHTTPServer(("0.0.0.0", PORT), AuditHTTPHandler)
    print(f"Mundo do Teo rodando com Banco de Tempo em http://0.0.0.0:{PORT}")
    server.serve_forever()
