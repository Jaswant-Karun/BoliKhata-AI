import sys
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[2] / "backend"
sys.path.insert(0, str(BACKEND_DIR))

from app.services.nlu.intent_parser import parse_merchant_utterance  # noqa: E402
from app.services.nlu.normalizer import extract_amount, normalize_transcript  # noqa: E402


def test_normalization_and_amount_extraction():
    assert normalize_transcript("Add ₹1,500 rs. credit to Ravi") == "Add rupees 1500 rupees credit to Ravi"
    assert extract_amount(normalize_transcript("Add 2k credit to Ravi")) == 2000.0
    assert extract_amount(normalize_transcript("Add five hundred rupees credit to Ravi")) == 500.0
    # Ambiguous multiple numbers must return None (never guess)
    assert extract_amount(normalize_transcript("Add 500 or 600 to Ravi")) is None


def test_english_credit_repayment_and_balance():
    existing = ["Ravi", "Meena"]

    c = parse_merchant_utterance("Add 500 rupees credit to Ravi today", existing)
    assert c.intent == "ADD_CREDIT"
    assert c.transaction_type == "CREDIT"
    assert c.amount == 500.0
    assert c.customer_name == "Ravi"
    assert c.date_hint is not None
    assert not c.needs_clarification

    r = parse_merchant_utterance("Meena paid ₹1,200 yesterday", existing)
    assert r.intent == "ADD_REPAYMENT"
    assert r.transaction_type == "REPAYMENT"
    assert r.amount == 1200.0
    assert r.customer_name == "Meena"
    assert r.date_hint is not None

    b = parse_merchant_utterance("How much does Ravi owe?", existing)
    assert b.intent == "CHECK_BALANCE"
    assert b.customer_name == "Ravi"


def test_tamil_english_tanglish_phrases():
    existing = ["Ravi", "Suresh"]

    c = parse_merchant_utterance("Ravi ku 500 kadan add pannu inniku", existing)
    assert c.intent == "ADD_CREDIT"
    assert c.transaction_type == "CREDIT"
    assert c.amount == 500.0
    assert c.customer_name == "Ravi"
    assert c.date_hint is not None

    r = parse_merchant_utterance("Suresh 200 thiruppi koduthan nethu", existing)
    assert r.intent == "ADD_REPAYMENT"
    assert r.transaction_type == "REPAYMENT"
    assert r.amount == 200.0
    assert r.customer_name == "Suresh"

    b = parse_merchant_utterance("Ravi balance evlo", existing)
    assert b.intent == "CHECK_BALANCE"
    assert b.customer_name == "Ravi"

    # New customer via Tanglish postposition "ku"
    new_c = parse_merchant_utterance("Karthik ku 300 kadan", existing)
    assert new_c.intent == "ADD_CREDIT"
    assert new_c.customer_name == "Karthik"
    assert new_c.amount == 300.0


def test_hindi_english_hinglish_phrases():
    existing = ["Ravi", "Meena"]

    c = parse_merchant_utterance("Ravi ko 500 udhaar likh do aaj", existing)
    assert c.intent == "ADD_CREDIT"
    assert c.transaction_type == "CREDIT"
    assert c.amount == 500.0
    assert c.customer_name == "Ravi"
    assert c.date_hint is not None

    r = parse_merchant_utterance("Meena ne 300 wapas jama kiya kal", existing)
    assert r.intent == "ADD_REPAYMENT"
    assert r.transaction_type == "REPAYMENT"
    assert r.amount == 300.0
    assert r.customer_name == "Meena"

    b = parse_merchant_utterance("Ravi ka hisab kitna", existing)
    assert b.intent == "CHECK_BALANCE"
    assert b.customer_name == "Ravi"


def test_confidence_and_clarification_guards():
    existing = ["Ravi"]

    low_conf = parse_merchant_utterance("Add 500 credit to Ravi", existing, confidence=0.25)
    assert low_conf.intent == "UNCLEAR"
    assert low_conf.needs_clarification is True

    missing_name = parse_merchant_utterance("Add 500 rupees credit", existing)
    assert missing_name.intent == "UNCLEAR"
    assert missing_name.needs_clarification is True
    assert "which customer" in (missing_name.clarification_prompt or "").lower()

    missing_amt = parse_merchant_utterance("Add credit to Ravi", existing)
    assert missing_amt.intent == "UNCLEAR"
    assert missing_amt.needs_clarification is True
    assert "amount" in (missing_amt.clarification_prompt or "").lower()

    ambiguous_verb = parse_merchant_utterance("Ravi 500", existing)
    assert ambiguous_verb.intent == "UNCLEAR"
    assert ambiguous_verb.needs_clarification is True
