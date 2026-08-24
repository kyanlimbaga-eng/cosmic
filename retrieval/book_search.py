import json
import os
import pickle
import numpy as np
import ollama
from functools import lru_cache
from database.queries import get_all_books

CACHE_FILE = "data/book_embeddings.pkl"
SIMILARITY_THRESHOLD = 0.50
EMBED_MODEL = "nomic-embed-text"
KEEP_ALIVE = "30m"


@lru_cache(maxsize=256)
def get_embedding(text):
    response = ollama.embeddings(
        model=EMBED_MODEL,
        prompt=text,
        keep_alive=KEEP_ALIVE
    )
    return tuple(response["embedding"])


def warm_embedding_model():
    """Load nomic-embed-text into memory so the first user query is fast."""
    get_embedding("library")


def cosine_similarity(a, b):
    a = np.asarray(a)
    b = np.asarray(b)
    return float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b)))


def build_book_embeddings():
    if os.path.exists(CACHE_FILE):
        print("[INFO] Loading cached book embeddings...")
        with open(CACHE_FILE, "rb") as f:
            return pickle.load(f)

    print("[INFO] Computing book embeddings for the first time...")

    books = get_all_books()
    book_embeddings = []

    for book in books:
        combined = (
            f'{book["title"]} '
            f'{book["author"]} '
            f'{" ".join(book["tags"])}'
        )
        embedding = tuple(get_embedding(combined))
        book_embeddings.append((book, embedding))

    os.makedirs("data", exist_ok=True)
    with open(CACHE_FILE, "wb") as f:
        pickle.dump(book_embeddings, f)

    print("[INFO] Embeddings cached successfully.")
    return book_embeddings


# Pre-compute once at startup
BOOK_EMBEDDINGS = build_book_embeddings()


def search_books(query):
    query_embedding = get_embedding(query)
    scored = []

    for book, book_embedding in BOOK_EMBEDDINGS:
        score = cosine_similarity(query_embedding, book_embedding)
        if score >= SIMILARITY_THRESHOLD:
            scored.append((score, book))

    scored.sort(key=lambda x: x[0], reverse=True)
    return [book for _, book in scored[:5]]