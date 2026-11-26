from flask import Flask, request, jsonify, render_template, Response
from core.chatbot_core import LibraryBotFramework
from admin.admin_routes import admin_bp
from database.db import init_db
import json
import random
import os
import threading
import time

app = Flask(__name__)

# Initialize database tables on startup
try:
    init_db()
except Exception as e:
    print(f"[DB WARNING] Could not initialize database: {e}")

# Register admin blueprint
app.register_blueprint(admin_bp)

# One bot instance per server (handles conversation history)
bot = LibraryBotFramework()

# Module-level cache for suggestion chips (books.json rarely changes)
_suggestion_books_cache = []

# Pre-load models in the background so the first request is fast
threading.Thread(target=bot.warm, daemon=True).start()

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/admin")
def admin():
    return render_template("admin.html")

@app.route("/chat", methods=["POST"])
def chat():
    msg = request.json.get("message", "")

    if not msg:
        return jsonify({"error": "No message provided"}), 400

    reply = bot.get_response(msg)
    return jsonify({"reply": reply})

@app.route("/chat/stream", methods=["POST"])
def chat_stream():
    """Stream the AI reply as SSE so it appears progressively."""
    msg = request.json.get("message", "")

    if not msg:
        return jsonify({"error": "No message provided"}), 400

    def generate():
        buf = []
        last = time.time()
        for piece in bot.stream_response(msg):
            buf.append(piece)
            if time.time() - last >= 0.04:
                yield f"data: {json.dumps({'delta': ''.join(buf)})}\n\n"
                buf = []
                last = time.time()
        if buf:
            yield f"data: {json.dumps({'delta': ''.join(buf)})}\n\n"
        yield f"data: {json.dumps({'done': True})}\n\n"

    return Response(generate(), mimetype="text/event-stream",
                    headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})

@app.route("/reset", methods=["POST"])
def reset():
    """Reset conversation history"""
    bot.reset_history()
    return jsonify({"status": "Conversation reset"})

@app.route("/suggestions")
def suggestions():
    """Return dynamic suggestion chips based on books.json"""
    try:
        if not _suggestion_books_cache:
            with open(os.getenv("BOOK_DATA_PATH", "data/books.json"), "r", encoding="utf-8") as f:
                _suggestion_books_cache.extend(json.load(f))
        books = _suggestion_books_cache

        # Collect all unique tags
        all_tags = list({tag.title() for book in books for tag in book.get("tags", [])})

        # Pick 2 random tags
        sampled_tags = random.sample(all_tags, min(2, len(all_tags)))
        chips = [f"Recommend a book about {tag}" for tag in sampled_tags]

        # Add 1 random book title suggestion
        random_book = random.choice(books)
        chips.append(f"Tell me about \"{random_book['title']}\"")

        # Add 1 random author suggestion
        authors = list({b["author"] for b in books})
        random_author = random.choice(authors)
        chips.append(f"Books by {random_author}")

        return jsonify({"suggestions": chips})

    except Exception as e:
        print(f"[Suggestions Error] {e}")
        return jsonify({"suggestions": [
            "Recommend me a book",
            "Best books for beginners",
            "Books about programming",
            "Books about history"
        ]})

def run_server():
    print("Library AI Web App")
    print("Main URL:  http://127.0.0.1:5000/")
    print("Admin URL: http://127.0.0.1:5000/admin")
    app.run(debug=False, threaded=True)
