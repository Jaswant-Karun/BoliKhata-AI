import re
import unicodedata
from datetime import datetime, timedelta, timezone

SMALL_NUMBERS = {
    "zero": 0, "one": 1, "two": 2, "three": 3, "four": 4, "five": 5,
    "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10,
    "eleven": 11, "twelve": 12, "thirteen": 13, "fourteen": 14, "fifteen": 15,
    "sixteen": 16, "seventeen": 17, "eighteen": 18, "nineteen": 19,
    "twenty": 20, "thirty": 30, "forty": 40, "fifty": 50,
    "sixty": 60, "seventy": 70, "eighty": 80, "ninety": 90,
    # Common Hinglish / Tanglish number words
    "ek": 1, "do": 2, "teen": 3, "char": 4, "paanch": 5, "das": 10,
    "bees": 20, "pachas": 50,
    "onnu": 1, "rendu": 2, "moonu": 3, "naalu": 4, "anju": 5, "pathu": 10,
}

SCALE_WORDS = {
    "hundred": 100,
    "sau": 100,
    "nooru": 100,
    "thousand": 1000,
    "hazaar": 1000,
    "hazar": 1000,
    "aayiram": 1000,
}

TODAY_WORDS = ("today", "inniku", "innaiku", "aaj", "இன்று", "आज")
YESTERDAY_WORDS = ("yesterday", "nethu", "naethu", "kal", "நேற்று", "कल")


def normalize_transcript(raw: str) -> str:
    """Normalize Unicode, currency markers, and comma-formatted numbers."""
    text = unicodedata.normalize("NFKC", raw).strip()
    text = re.sub(r"[₹]", " rupees ", text)
    text = re.sub(r"\b(?:rs|inr)\.?(?=\s|$)", " rupees ", text, flags=re.IGNORECASE)
    # Remove commas inside numbers like 1,500 -> 1500
    text = re.sub(r"(?<=\d),(?=\d)", "", text)
    # Expand shorthand like 2k -> 2000
    text = re.sub(
        r"\b(\d+(?:\.\d+)?)\s*k\b",
        lambda m: str(int(float(m.group(1)) * 1000)),
        text,
        flags=re.IGNORECASE,
    )
    text = re.sub(r"\s+", " ", text).strip()
    return text


def extract_date_hint(text: str) -> str | None:
    """Detect common English, Tamil, and Hindi relative date expressions."""
    lower = text.lower()
    now = datetime.now(timezone.utc).date()
    if any(w in lower for w in TODAY_WORDS):
        return now.isoformat()
    if any(w in lower for w in YESTERDAY_WORDS):
        return (now - timedelta(days=1)).isoformat()
    return None


def _words_to_number(tokens: list[str]) -> float | None:
    total = 0
    current = 0
    found = False
    for tok in tokens:
        if tok in SMALL_NUMBERS:
            current += SMALL_NUMBERS[tok]
            found = True
        elif tok in SCALE_WORDS:
            scale = SCALE_WORDS[tok]
            if current == 0:
                current = 1
            current *= scale
            if scale >= 1000:
                total += current
                current = 0
            found = True
        elif found:
            break
    val = total + current
    return float(val) if found and val > 0 else None


def extract_amount(normalized_text: str) -> float | None:
    """Extract a single unambiguous positive rupee amount from normalized text."""
    digit_matches = re.findall(r"\b(\d+(?:\.\d{1,2})?)\b", normalized_text)
    if len(digit_matches) == 1:
        val = float(digit_matches[0])
        return val if val > 0 else None
    if len(digit_matches) > 1:
        # Ambiguous multiple numbers — never guess
        return None

    # Fallback: number words (e.g. "five hundred", "paanch sau")
    tokens = re.findall(r"[a-zA-Z]+", normalized_text.lower())
    for idx, tok in enumerate(tokens):
        if tok in SMALL_NUMBERS or tok in SCALE_WORDS:
            parsed = _words_to_number(tokens[idx:])
            if parsed is not None:
                return parsed
    return None
