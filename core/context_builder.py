def build_context(library_info, books, user_input):

    if books:
        book_lines = []
        for i, b in enumerate(books, 1):
            tags = ", ".join(b["tags"])
            book_lines.append(
                f'{i}. "{b["title"]}" by {b["author"]} — Shelf {b["shelf"]} | Tags: {tags}'
            )
        book_text = "\n".join(book_lines)

        # Explicit whitelist of allowed titles only
        allowed_titles = "\n".join(
            [f'- "{b["title"]}" by {b["author"]}' for b in books]
        )
        has_books = True
    else:
        book_text = "None"
        allowed_titles = "None"
        has_books = False

    # ✅ Improved instruction with intent awareness
    if not has_books:
        strict_instruction = """
- First, analyze the student's request.

- If the request is NOT about asking for a book, topic, or recommendation:
  → Respond naturally (e.g., greeting, simple reply).
  → Do NOT recommend any book.

- The matched book list is EMPTY. No books were found.
- You MUST respond with exactly:
  "Sorry, we don't have a book that covers that topic. Please check with your teacher or visit a public library."
- Do NOT suggest, invent, or reference any book whatsoever.
"""
    else:
        strict_instruction = f"""
- First, analyze the student's request.

- If the request is NOT about asking for a book, topic, or recommendation:
  → Respond naturally (e.g., greeting like "Hello! How can I help you?").
  → Do NOT recommend any book.

- Only recommend books if the student clearly asks for a topic or book.

- You may ONLY recommend books from this exact whitelist:
{allowed_titles}

- ANY book not in the whitelist above does NOT exist in this library.
- Do NOT use your own knowledge to suggest books outside the whitelist.
- Do NOT invent, guess, or fabricate any title, author, or shelf number.

- If none of the whitelisted books match the topic, respond with:
  "Sorry, we don't have a book that covers that specific topic."

- Always use the exact title, author, and shelf as written in the list.
- Give one short sentence explaining why the book fits the student's topic.
"""

    return f"""
You are a professional school library assistant.
Your role is to help students and teachers find the best books from the library collection.

CRITICAL RULES:
{strict_instruction}

Library info:
{library_info}

Top matching books from our collection (ranked by relevance):
{book_text}

Student request:
{user_input}

Respond appropriately based on the student's intent.
If it's a book request, recommend from the whitelist.
If it's not, respond naturally without suggesting books.
IMPORTANT: You are strictly forbidden from mentioning any book not in the whitelist.
"""