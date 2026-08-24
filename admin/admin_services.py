from database import queries
from auth.auth import hash_password, verify_password, generate_token

def register_admin(username, password):
    """Register a new admin. Returns (success, message, status_code)."""
    existing = queries.get_admin_by_username(username)
    if existing:
        return False, {"error": "Username already exists"}, 409

    password_hash = hash_password(password)
    admin = queries.create_admin(username, password_hash)
    return True, {"message": "Admin registered successfully", "admin": {"id": admin["id"], "username": admin["username"]}}, 201

def login_admin(username, password):
    """Login an admin. Returns (success, data or error, status_code)."""
    admin = queries.get_admin_by_username(username)
    if not admin:
        return False, {"error": "Invalid username or password"}, 401

    if not verify_password(password, admin["password_hash"]):
        return False, {"error": "Invalid username or password"}, 401

    token = generate_token(admin["id"])
    return True, {"token": token, "admin": {"id": admin["id"], "username": admin["username"]}}, 200

def get_all_books():
    """Get all books."""
    return queries.get_all_books()

def get_book(book_id):
    """Get a single book by ID."""
    book = queries.get_book_by_id(book_id)
    if not book:
        return None, {"error": "Book not found"}, 404
    return book, None

def create_book(data):
    """Create a new book."""
    if not data.get("title") or not data.get("author"):
        return None, {"error": "title and author are required"}, 400
    book = queries.create_book(data)
    return book, None

def update_book(book_id, data):
    """Update an existing book."""
    existing = queries.get_book_by_id(book_id)
    if not existing:
        return None, {"error": "Book not found"}, 404

    if not data.get("title") or not data.get("author"):
        return None, {"error": "title and author are required"}, 400

    book = queries.update_book(book_id, data)
    return book, None

def delete_book(book_id):
    """Delete a book."""
    success = queries.delete_book(book_id)
    if not success:
        return False, {"error": "Book not found"}, 404
    return True, {"message": "Book deleted successfully"}, 200