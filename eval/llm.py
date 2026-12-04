"""Helpers for calling the Gemini API from Vistara evaluation scripts."""
import json
import os
import re
import time
from pathlib import Path

import requests
from dotenv import load_dotenv

load_dotenv(Path(__file__).parent / ".env")

PROMPT_DIR = Path(__file__).resolve().parents[1] / "backend" / "src" / "main" / "resources" / "prompts"
API_ROOT = "https://generativelanguage.googleapis.com/v1beta/models"


def load_prompt(name, **values):
    """Read a prompt file and fill every {{placeholder}}. Lists become bullet lines."""
    text = (PROMPT_DIR / name).read_text(encoding="utf-8")
    for key, value in values.items():
        if isinstance(value, list):
            value = "\n".join("- " + str(item) for item in value)
        elif isinstance(value, dict):
            value = json.dumps(value, ensure_ascii=False)
        text = text.replace("{{" + key + "}}", str(value))
    leftover = re.findall(r"\{\{(\w+)\}\}", text)
    if leftover:
        raise ValueError("Unfilled placeholders: " + ", ".join(leftover))
    return text


def ask(prompt, temperature=0.0, retries=3):
    """Send one prompt to Gemini and return the reply text."""
    key = os.getenv("GEMINI_API_KEY")
    model = os.getenv("GEMINI_MODEL")
    if not key or not model:
        raise RuntimeError("Set GEMINI_API_KEY and GEMINI_MODEL in eval/.env")
    model = model.removeprefix("models/")
    url = f"{API_ROOT}/{model}:generateContent"
    body = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": temperature, "responseMimeType": "application/json"},
    }
    last_error = None
    for attempt in range(retries):
        try:
            r = requests.post(url, headers={"x-goog-api-key": key}, json=body, timeout=60)
            if r.status_code == 200:
                return r.json()["candidates"][0]["content"]["parts"][0]["text"]
            last_error = f"HTTP {r.status_code}: {r.text[:300]}"
        except (requests.RequestException, KeyError, IndexError, ValueError) as e:
            last_error = repr(e)
        time.sleep(2 ** attempt)
    raise RuntimeError("Gemini call failed: " + str(last_error))


def parse_json(raw):
    """Parse a model reply as JSON, tolerating ```json fences."""
    cleaned = re.sub(r"^```(?:json)?\s*|\s*```$", "", raw.strip())
    return json.loads(cleaned)


def ask_json(prompt, **kwargs):
    return parse_json(ask(prompt, **kwargs))
