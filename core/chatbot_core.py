import os
import ollama
from core.context_builder import build_context
from recommender.recommend import recommend_books
from retrieval.book_search import search_books, warm_embedding_model


class LibraryBotFramework:
    def __init__(self):
        # Pull settings from .env
        self.model_name = os.getenv("MODEL_NAME", "llama3")
        self.library_info = os.getenv("SYSTEM_PROMPT", "You are a helpful librarian.")
        self.temperature = float(os.getenv("AI_TEMPERATURE", "0.7"))
        self.max_results = 5
        self.conversation_history = []
        self.warmed = False

    def _get_options(self):
        return {
            "temperature": self.temperature,
            "num_ctx": 4096,
        }

    def warm(self):
        """Pre-load both models so the first user request is fast."""
        if self.warmed:
            return
        try:
            warm_embedding_model()
        except Exception as e:
            print(f"[Warm Embedding Error] {e}")
        try:
            ollama.chat(
                model=self.model_name,
                messages=[{"role": "user", "content": "hi"}],
                options={"num_ctx": 4096, "num_predict": 1},
                keep_alive="30m"
            )
        except Exception as e:
            print(f"[Warm Chat Error] {e}")
        self.warmed = True
        print("[INFO] Models pre-loaded")

    def _get_combined_data(self, user_input):
        """Internal logic to merge search and recommendations"""
        try:
            results = search_books(user_input)
        except Exception as e:
            print(f"[Search Error] {e}")
            results = []

        # recommend_books is the same underlying search, so re-running it
        # would only duplicate work; results are identical.
        return results[:self.max_results]

    def get_response(self, user_input):
        """Main entry point for any interface (Web, CLI, Voice, etc.)"""
        data_context = self._get_combined_data(user_input)
        full_context = build_context(self.library_info, data_context, user_input)

        # Build messages with conversation history
        messages = [{"role": "system", "content": full_context}]
        messages += self.conversation_history
        messages.append({"role": "user", "content": user_input})

        options = self._get_options()

        try:
            response = ollama.chat(
                model=self.model_name,
                messages=messages,
                options=options,
                keep_alive="30m"
            )
            reply = response["message"]["content"]

        except Exception as e:
            print(f"[Ollama Error] {e}")
            reply = "Sorry, I'm having trouble connecting to the AI model. Please make sure Ollama is running."

        # Save to conversation history
        self.conversation_history.append({"role": "user", "content": user_input})
        self.conversation_history.append({"role": "assistant", "content": reply})

        return reply

    def stream_response(self, user_input):
        """Stream the AI reply token-by-token (identical final text)."""
        data_context = self._get_combined_data(user_input)
        full_context = build_context(self.library_info, data_context, user_input)

        messages = [{"role": "system", "content": full_context}]
        messages += self.conversation_history
        messages.append({"role": "user", "content": user_input})

        options = self._get_options()

        reply_parts = []
        stream = None
        try:
            stream = ollama.chat(
                model=self.model_name,
                messages=messages,
                options=options,
                keep_alive="30m",
                stream=True
            )
            for chunk in stream:
                piece = chunk["message"]["content"]
                reply_parts.append(piece)
                yield piece

        except GeneratorExit:
            # Client disconnected — abort generation to free the model slot
            if stream is not None:
                try:
                    stream.close()
                except Exception:
                    pass
            raise

        except Exception as e:
            print(f"[Ollama Error] {e}")
            fallback = "Sorry, I'm having trouble connecting to the AI model. Please make sure Ollama is running."
            reply_parts.append(fallback)
            yield fallback

        finally:
            if stream is not None:
                try:
                    stream.close()
                except Exception:
                    pass

        reply = "".join(reply_parts)

        # Save to conversation history
        self.conversation_history.append({"role": "user", "content": user_input})
        self.conversation_history.append({"role": "assistant", "content": reply})

    def reset_history(self):
        """Clear conversation history — useful for new web sessions"""
        self.conversation_history = []

    def get_history(self):
        """Return current conversation history"""
        return self.conversation_history


# ── Compatibility helpers (CLI / GUI / Voice interfaces) ─────────────────────
bot = LibraryBotFramework()


def generate_response(user_input):
    """Standalone helper used by the CLI and GUI interfaces."""
    return bot.get_response(user_input)