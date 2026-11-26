"""
One-time migration script to transfer books from books.json to PostgreSQL.
Run this once before starting the server for the first time.
"""
import json
import os
import sys

# Add project root to path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from database.db import init_db, get_connection, release_connection
from database.queries import get_all_books as db_get_all_books, create_book as db_create_book

def migrate_books():
    """Migrate all books from books.json to PostgreSQL."""
    books_path = os.path.join(os.path.dirname(__file__), "..", "data", "books.json")

    if not os.path.exists(books_path):
        print(f"[ERROR] books.json not found at {books_path}")
        return

    print("[MIGRATION] Initializing database tables...")
    init_db()

    with open(books_path, "r", encoding="utf-8") as f:
        books = json.load(f)

    print(f"[MIGRATION] Found {len(books)} books in books.json")

    # Check if books already exist in DB
    existing = db_get_all_books()
    if existing:
        print(f"[MIGRATION] Database already has {len(existing)} books. Skipping migration.")
        print("[MIGRATION] To re-migrate, clear the books table first.")
        return

    success_count = 0
    error_count = 0

    for book in books:
        try:
            db_create_book(book)
            success_count += 1
            print(f"  [OK] {book['title']}")
        except Exception as e:
            error_count += 1
            print(f"  [ERROR] {book.get('title', 'Unknown')} - {e}")

    print(f"\n[MIGRATION] Complete: {success_count} migrated, {error_count} errors")

if __name__ == "__main__":
    migrate_books()