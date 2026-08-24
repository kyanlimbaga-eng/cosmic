from functools import wraps
from flask import request, jsonify
from auth.auth import decode_token

def admin_required(f):
    """Decorator to protect routes with JWT authentication."""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        auth_header = request.headers.get("Authorization", "")
        if not auth_header.startswith("Bearer "):
            return jsonify({"error": "Missing or invalid authorization header"}), 401

        token = auth_header[7:]  # Strip "Bearer " prefix
        payload = decode_token(token)
        if payload is None:
            return jsonify({"error": "Invalid or expired token"}), 401

        request.admin_id = payload.get("admin_id")
        return f(*args, **kwargs)
    return decorated_function