import os
import psycopg2
from psycopg2 import pool

# Connection pool
_connection_pool = None

def get_pool():
    """Get or create the connection pool."""
    global _connection_pool
    if _connection_pool is None:
        # Try DATABASE_URL first, then fall back to individual env vars
        database_url = os.getenv("DATABASE_URL")
        if database_url:
            _connection_pool = psycopg2.pool.SimpleConnectionPool(1, 10, database_url)
        else:
            _connection_pool = psycopg2.pool.SimpleConnectionPool(
                1, 10,
                host=os.getenv("DB_HOST", "localhost"),
                port=int(os.getenv("DB_PORT", "5432")),
                database=os.getenv("DB_NAME", "library_db"),
                user=os.getenv("DB_USER", "postgres"),
                password=os.getenv("DB_PASSWORD", "")
            )
    return _connection_pool

def get_connection():
    """Get a connection from the pool."""
    pool = get_pool()
    return pool.getconn()

def release_connection(conn):
    """Return a connection to the pool."""
    if conn:
        pool = get_pool()
        pool.putconn(conn)

def init_db():
    """Initialize database tables."""
    conn = get_connection()
    try:
        with conn.cursor() as cur:
            # Enable uuid extension
            cur.execute('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"')

            # Create Admin table
            cur.execute("""
                CREATE TABLE IF NOT EXISTS admins (
                    id SERIAL PRIMARY KEY,
                    username VARCHAR(255) UNIQUE NOT NULL,
                    password_hash VARCHAR(255) NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)

            # Create Books table
            cur.execute("""
                CREATE TABLE IF NOT EXISTS books (
                    id SERIAL PRIMARY KEY,
                    title VARCHAR(500) NOT NULL,
                    author VARCHAR(255) NOT NULL,
                    shelf VARCHAR(100),
                    tags TEXT DEFAULT '',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)

            # Create index for full-text search
            cur.execute("""
                CREATE INDEX IF NOT EXISTS idx_books_title_author
                ON books (title, author)
            """)

            conn.commit()
            print("[DB] Tables initialized successfully")
    finally:
        release_connection(conn)