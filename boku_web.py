import json
import os
import random
import uuid
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

from boku_text import (
    CATS,
    LIFE_BONUS,
    MAX_LIVES,
    POINTS_DRAW,
    POINTS_WIN,
    TOTAL_ROUNDS,
    WIN_REASONS,
    determine_outcome,
)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
HTML_PATH = os.path.join(BASE_DIR, "boku_interface.html")

SESSIONS = {}


def create_session(cat_key, timer_limit):
    session_id = str(uuid.uuid4())
    if cat_key not in CATS:
        cat_key = "1"
    timer_limit = 5 if timer_limit == 5 else 10
    SESSIONS[session_id] = {
        "session_id": session_id,
        "cat_key": cat_key,
        "cat": CATS[cat_key],
        "timer_limit": timer_limit,
        "round": 1,
        "player_score": 0,
        "bot_score": 0,
        "lives": MAX_LIVES,
        "wins": 0,
        "draws": 0,
        "losses": 0,
        "history": [],
        "finished": False,
    }
    return SESSIONS[session_id]


def play_python_round(session, player_move):
    if session["finished"]:
        return {"error": "Match already finished"}, None

    bot_move = random.choice(["rock", "paper", "scissors"])
    round_num = session["round"]

    if player_move is None:
        outcome = "timeout"
        session["losses"] += 1
        session["lives"] = max(0, session["lives"] - 1)
        session["bot_score"] += POINTS_WIN
        detail = f"Kitty Bot played {bot_move.title()}."
        session["history"].append({"round": round_num, "outcome": "timeout"})
    else:
        outcome = determine_outcome(player_move, bot_move)
        if outcome == "win":
            session["player_score"] += POINTS_WIN
            session["wins"] += 1
            detail = WIN_REASONS[(player_move, bot_move)]
            session["history"].append({"round": round_num, "outcome": "win"})
        elif outcome == "draw":
            session["player_score"] += POINTS_DRAW
            session["bot_score"] += POINTS_DRAW
            session["draws"] += 1
            detail = f"Both chose {player_move.title()}!"
            session["history"].append({"round": round_num, "outcome": "draw"})
        else:
            session["losses"] += 1
            session["lives"] = max(0, session["lives"] - 1)
            session["bot_score"] += POINTS_WIN
            detail = WIN_REASONS[(bot_move, player_move)]
            session["history"].append({"round": round_num, "outcome": "loss"})

    round_result = {
        "round": round_num,
        "player_move": player_move,
        "bot_move": bot_move,
        "outcome": outcome,
        "detail": detail,
    }

    if session["round"] >= TOTAL_ROUNDS:
        session["finished"] = True
        life_bonus = session["lives"] * LIFE_BONUS
        final_score = session["player_score"] + life_bonus
        if session["wins"] > session["losses"]:
            winner = "player"
        elif session["losses"] > session["wins"]:
            winner = "bot"
        else:
            winner = "tie"
        round_result["summary"] = {
            "winner": winner,
            "base_score": session["player_score"],
            "life_bonus": life_bonus,
            "final_score": final_score,
            "wins": session["wins"],
            "draws": session["draws"],
            "losses": session["losses"],
            "lives": session["lives"],
            "history": session["history"],
        }
    else:
        session["round"] += 1

    return round_result, session


class BokuHandler(BaseHTTPRequestHandler):
    def _send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_json(self):
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        raw = self.rfile.read(length).decode("utf-8")
        return json.loads(raw)

    def do_GET(self):
        if self.path in ("/", "/index.html", "/boku_interface.html"):
            with open(HTML_PATH, "rb") as f:
                data = f.read()
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        if self.path == "/api/config":
            self._send_json(
                200,
                {
                    "engine": "python",
                    "total_rounds": TOTAL_ROUNDS,
                    "max_lives": MAX_LIVES,
                    "points_win": POINTS_WIN,
                    "points_draw": POINTS_DRAW,
                    "life_bonus": LIFE_BONUS,
                    "cats": CATS,
                },
            )
            return

        self._send_json(404, {"error": "Not found"})

    def do_POST(self):
        try:
            body = self._read_json()
        except Exception:
            self._send_json(400, {"error": "Invalid JSON"})
            return

        if self.path == "/api/start":
            cat_key = str(body.get("cat_key", "1"))
            timer_limit = int(body.get("timer_limit", 10))
            session = create_session(cat_key, timer_limit)
            self._send_json(200, {"session": session})
            return

        if self.path == "/api/move":
            session_id = body.get("session_id")
            session = SESSIONS.get(session_id)
            if not session:
                self._send_json(404, {"error": "Session not found"})
                return
            move = body.get("move")
            if move not in ("rock", "paper", "scissors", None):
                self._send_json(400, {"error": "Invalid move"})
                return
            result, updated = play_python_round(session, move)
            if updated is None:
                self._send_json(400, result)
                return
            self._send_json(200, {"round_result": result, "session": updated})
            return

        if self.path == "/api/reset":
            session_id = body.get("session_id")
            old = SESSIONS.get(session_id)
            cat_key = old["cat_key"] if old else str(body.get("cat_key", "1"))
            timer_limit = old["timer_limit"] if old else int(body.get("timer_limit", 10))
            session = create_session(cat_key, timer_limit)
            self._send_json(200, {"session": session})
            return

        self._send_json(404, {"error": "Not found"})


def run(port=5000):
    server = ThreadingHTTPServer(("127.0.0.1", port), BokuHandler)
    print(f"boku Python + HTML interface running at http://127.0.0.1:{port}/")
    server.serve_forever()


if __name__ == "__main__":
    run()
