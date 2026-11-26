import speech_recognition as sr
import pyttsx3
from core.chatbot_core import bot  # Import your existing framework core

class VoiceInterface:
    def __init__(self):
        # Initialize the "Voice" (Text-to-Speech)
        self.engine = pyttsx3.init()
        self.engine.setProperty('rate', 175)  # Speed of speech
        
        # Initialize the "Ear" (Speech-to-Text)
        self.recognizer = sr.Recognizer()
        self.microphone = sr.Microphone()

    def speak(self, text):
        """Convert text response from Llama into audible speech"""
        print(f"Bot says: {text}")
        self.engine.say(text)
        self.engine.runAndWait()

    def listen(self):
        """Listen to the user via microphone and convert to text"""
        with self.microphone as source:
            print("\nListening... (Speak now)")
            self.recognizer.adjust_for_ambient_noise(source)
            audio = self.recognizer.listen(source)

        try:
            print("Processing voice...")
            user_text = self.recognizer.recognize_google(audio)
            print(f"You said: {user_text}")
            return user_text
        except sr.UnknownValueError:
            return "I couldn't understand the audio."
        except sr.RequestError:
            return "Speech service is down."

    def start_conversation(self):
        """The main loop for the Voice Interface"""
        self.speak("Hello! I am your library assistant. How can I help you today?")
        
        while True:
            user_input = self.listen()
            
            if "exit" in user_input.lower() or "stop" in user_input.lower():
                self.speak("Goodbye!")
                break
            
            if user_input:
                # 1. Send voice-text to your Framework Core
                response = bot.get_response(user_input)
                
                # 2. Speak the Llama response out loud
                self.speak(response)

if __name__ == "__main__":
    voice_bot = VoiceInterface()
    voice_bot.start_conversation()