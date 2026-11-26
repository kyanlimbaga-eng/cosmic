from database.db import get_connection, release_connection

def get_all_books():
    """Fetch all books from the database."""
    conn = get_connection()
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT id, title, author, shelf, tags, created_at, updated_at FROM books ORDER BY id")
            rows = cur.fetchall()
            return [_row_to_book(row) for row in rows]
    finally:
        release_connection(conn)

def get_book_by_id(book_id):
    """Fetch a single book by ID."""
    conn = get_connection()
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT id, title, author, shelf, tags, created_at, updated_at FROM books WHERE id = %s", (book_id,))
            row = cur.fetchone()
            return _row_to_book(row) if row else None
    finally:
        release_connection(conn)

def search_books(query):
    """Search books by title or author (case-insensitive)."""
    conn = get_connection()
    try:
        with conn.cursor() as cur:
            cur.execute(
                "SELECT id, title, author, shelf, tags, created_at, updated_at FROM books "
                "WHERE LOWER(title) LIKE %s OR LOWER(author) LIKE %s "
                "ORDER BY id",
                (f"%{query}%", f"%{query}%")
            )
            rows = cur.fetchall()
            return [_row_to_book(row) for row in rows]
    finally:
        release_connection(conn)

def create_book(data):
    """Insert a new book."""
    conn = get_connection()
    try:
        with conn.cursor() as cur:
            tags = data.get("tags", [])
            tags_str = ",".join(tags) if isinstance(tags, list) else tags or ""
            cur.execute(
                "INSERT INTO books (title, author, shelf, tags) VALUES (%s, %s, %s, %s) "
                "RETURNING id, title, author, shelf, tags, created_at, updated_at",
                (data["title"], data["author"], data.get("shelf", ""), tags_str)
            )
            row = cur.fetchone()
            conn.commit()
            return _row_to_book(row)
    finally:
        release_connection(conn)

def update_book(book_id, data):
    """Update an existing book."""
    conn = get_connection()
    try:
        with conn.cursor() as cur:
            tags = data.get("tags", [])
            tags_str = ",".join(tags) if isinstance(tags, list) else data.get("tags", "")
            cur.execute(
                "UPDATE books SET title = %s, author = %s, shelf = %s, tags = %s, "
                "updated_at = CURRENT_TIMESTAMP WHERE id = %s "
                "RETURNING id, title, author, shelf, tags, created_at, updated_at",
                (data["title"], data["author"], data.get("shelf", ""), tags_str, book_id)
            )
            row = cur.fetchone()
            conn.commit()
            return _row_to_book(row) if row else None
    finally:
        release_connection(conn)

def delete_book(book_id):
    """Delete a book by ID."""
    conn = get_connection()
    try:
        with conn.cursor() as cur:
            cur.execute("DELETE FROM books WHERE id = %s RETURNING id", (book_id,))
            deleted = cur.fetchone()
            conn.commit()
            return deleted is not None
    finally:
        release_connection(conn)

def create_admin(username, password_hash):
    """Create a new admin user."""
    conn = get_connection()
    try:
        with conn.cursor() as cur:
            cur.execute(
                "INSERT INTO admins (username, password_hash) VALUES (%s, %s) "
                "RETURNING id, username, created_at",
                (username, password_hash)
            )
            row = cur.fetchone()
            conn.commit()
            return {"id": row[0], "username": row[1], "created_at": row[2]} if row else None
    finally:
        release_connection(conn)

def get_admin_by_username(username):
    """Fetch an admin by username."""
    conn = get_connection()
    try:
        with conn.cursor() as cur:
            cur.execute("SELECT id, username, password_hash, created_at FROM admins WHERE username = %s", (username,))
            row = cur.fetchone()
            return {"id": row[0], "username": row[1], "password_hash": row[2], "created_at": row[3]} if row else None
    finally:
        release_connection(conn)

def _row_to_book(row):
    """Convert a database row to a book dict."""
    tags_str = row[4] or ""
    tags = tags_str.split(",") if tags_str else []
    return {
        "id": row[0],
        "title": row[1],
        "author": row[2],
        "shelf": row[3] or "",
        "tags": [t.strip() for t in tags if t.strip()],
        "created_at": row[5].isoformat() if row[5] else None,
        "updated_at": row[6].isoformat() if row[6] else None,
    }