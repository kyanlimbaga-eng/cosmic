import tkinter as tk
from core.chatbot_core import generate_response

def run_gui():

    def send():
        user = entry.get()
        chat.insert(tk.END, "You: " + user + "\n")

        reply = generate_response(user)
        chat.insert(tk.END, "Bot: " + reply + "\n\n")

        entry.delete(0, tk.END)
        append_message("  You", "user_label", user_text, "user_msg")

        status_var.set("Thinking…")
        root.update_idletasks()

        reply = generate_response(user_text)
        append_message("📚 Library AI", "bot_label", reply, "bot_msg")
        status_var.set("Ready")

    send_btn.config(command=send)
    entry.bind("<Return>", send)

    root.mainloop()


if __name__ == "__main__":
    run_gui()