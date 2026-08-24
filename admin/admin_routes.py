from flask import Blueprint, request, jsonify
from auth.middleware import admin_required
from admin import admin_services

admin_bp = Blueprint("admin", __name__, url_prefix="/admin")

@admin_bp.route("/register", methods=["POST"])
def register():
    """Register a new admin user."""
    data = request.get_json()
    if not data or not data.get("username") or not data.get("password"):
        return jsonify({"error": "username and password are required"}), 400

    success, response, status_code = admin_services.register_admin(
        data["username"], data["password"]
    )
    return jsonify(response), status_code

@admin_bp.route("/login", methods=["POST"])
def login():
    """Login an admin user and return a JWT token."""
    data = request.get_json()
    if not data or not data.get("username") or not data.get("password"):
        return jsonify({"error": "username and password are required"}), 400

    success, response, status_code = admin_services.login_admin(
        data["username"], data["password"]
    )
    return jsonify(response), status_code

@admin_bp.route("/books", methods=["GET"])
@admin_required
def list_books():
    """Get all books (protected)."""
    books = admin_services.get_all_books()
    return jsonify({"books": books}), 200

@admin_bp.route("/books", methods=["POST"])
@admin_required
def add_book():
    """Create a new book (protected)."""
    data = request.get_json()
    if not data:
        return jsonify({"error": "Request body is required"}), 400

    book, error = admin_services.create_book(data)
    if error:
        return jsonify(error), 400
    return jsonify({"book": book}), 201

@admin_bp.route("/books/<int:book_id>", methods=["GET"])
@admin_required
def get_book(book_id):
    """Get a single book by ID (protected)."""
    book, error = admin_services.get_book(book_id)
    if error:
        return jsonify(error), error.get("error", "Not Found") == "Book not found" and 404 or 400
    return jsonify({"book": book}), 200

@admin_bp.route("/books/<int:book_id>", methods=["PUT"])
@admin_required
def edit_book(book_id):
    """Update a book (protected)."""
    data = request.get_json()
    if not data:
        return jsonify({"error": "Request body is required"}), 400

    book, error = admin_services.update_book(book_id, data)
    if error:
        status = 404 if error.get("error") == "Book not found" else 400
        return jsonify(error), status
    return jsonify({"book": book}), 200

@admin_bp.route("/books/<int:book_id>", methods=["DELETE"])
@admin_required
def remove_book(book_id):
    """Delete a book (protected)."""
    success, response, status_code = admin_services.delete_book(book_id)
    return jsonify(response), status_code