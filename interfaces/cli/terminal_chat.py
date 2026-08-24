from core.chatbot_core import generate_response

def run_cli():

    print("Smart Library Chatbot Ready! (type exit)\n")

    while True:

        user = input("You: ")

        if user.lower() == "exit":
            break

        reply = generate_response(user)

        print("Bot:", reply)
