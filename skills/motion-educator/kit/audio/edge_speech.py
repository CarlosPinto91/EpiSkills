"""Stream a single Edge TTS performance and write Motion Educator word times."""
import asyncio
from html import unescape
import inspect
import json
from pathlib import Path
import socket
import sys

try:
    import edge_tts
except ImportError:
    sys.exit("Missing edge-tts. Install it in the current Python environment with python -m pip install edge-tts")

if "boundary" not in inspect.signature(edge_tts.Communicate).parameters:
    sys.exit("This edge-tts version lacks WordBoundary. Run python -m pip install --upgrade edge-tts")


async def perform(folder, request):
    speech = edge_tts.Communicate(**request, boundary="WordBoundary")
    words = []
    with (folder / "take.mp3").open("wb") as audio:
        async for event in speech.stream():
            if event["type"] == "audio":
                audio.write(event["data"])
            elif event["type"] == "WordBoundary":
                # Edge uses 100-nanosecond ticks. The timeline reads seconds.
                start = event["offset"] / 10_000_000
                end = (event["offset"] + event["duration"]) / 10_000_000
                text = unescape(event["text"]).strip()
                if not text or start < 0 or end <= start or (words and start < words[-1]["start"]):
                    sys.exit("Invalid word timings from Edge TTS.")
                words.append({"text": text, "start": start, "end": end, "type": "word"})
        if not words or not audio.tell():
            sys.exit("Edge TTS returned no audio or no word timings.")
    (folder / "words.json").write_text(json.dumps({"words": words}, ensure_ascii=False) + "\n", encoding="utf-8")


async def generate(folder, request):
    for attempt in range(3):
        try:
            return await perform(folder, request)
        except OSError as exc:
            # aiohttp wraps transient DNS errors. Never switch to another provider.
            if attempt == 2 or not isinstance(exc.__cause__ or exc, socket.gaierror):
                raise
            await asyncio.sleep(attempt + 1)


if __name__ == "__main__":
    if sys.argv[1] == "--check":
        from importlib.metadata import version
        print(version("edge-tts"))
    else:
        try:
            asyncio.run(generate(Path(sys.argv[1]), json.load(sys.stdin.buffer)))
        except Exception as exc:
            # Network errors can include service URLs and temporary credentials.
            sys.exit(f"Edge TTS failed ({type(exc).__name__}). Check the network, voice ID, rate and pitch.")
