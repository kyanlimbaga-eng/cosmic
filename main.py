import argparse
from dotenv import load_dotenv

load_dotenv()  # ← Load your .env first!

def main():
    parser = argparse.ArgumentParser(description="AI Library Assistant")
    parser.add_argument(
        "--interface",
        choices=["cli", "web", "gui", "voice"],
        default="web",
        help="Choose which interface to run"
    )
    args = parser.parse_args()

    if args.interface == "cli":
        from interfaces.cli.terminal_chat import run_cli
        run_cli()
    elif args.interface == "web":
        from interfaces.web.server import run_server
        run_server()
    # elif args.interface == "gui":
    #     from interfaces.gui.gui_chat import run_gui
    #     run_gui()
    # elif args.interface == "voice":
    #     from interfaces.voice.voice_app import run_voice
    #     run_voice()

if __name__ == "__main__":
    main()