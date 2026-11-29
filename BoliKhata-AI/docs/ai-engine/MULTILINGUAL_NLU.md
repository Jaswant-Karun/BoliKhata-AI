# BoliKhata AI — Multilingual Conversational Understanding Engine

## 1. Pipeline (`backend/app/services/nlu/`)
1. **Normalization (`normalizer.py`)**:
   - NFKC Unicode normalization.
   - Currency normalization (`₹`, `Rs.`, `INR` -> `rupees`), comma stripping (`1,500` -> `1500`), shorthand expansion (`2k` -> `2000`), and English/Hinglish/Tanglish number-word parsing (`five hundred` -> `500`).
   - Relative date expression detection (`today`/`inniku`/`aaj`, `yesterday`/`nethu`/`kal`).
2. **Intent & Entity Extraction (`intent_parser.py`)**:
   - Extracts `ADD_CREDIT`, `ADD_REPAYMENT`, `CHECK_BALANCE`, or `UNCLEAR`.
   - Matches existing merchant customers first, then falls back to English prepositions (`to`, `from`, `for`) and Tanglish/Hinglish postpositions (`ku`, `kitta`, `ko`, `se`, `ka`, `ne`).
3. **Safety & Ambiguity Guards**:
   - Never guesses when confidence `< 0.45`, multiple numbers appear, or customer/amount/intent is missing.
   - Returns targeted clarification prompts instead of fabricating values.
   - Works deterministically with zero paid API keys.

## 2. Language Support & Testing Status

| Language | Code | Status | Notes |
| :--- | :--- | :--- | :--- |
| **English (India)** | `en-IN` | **Tested** | Unit-tested in `test_multilingual_nlu.py` & `test_api_v1_endpoints.py`. |
| **Tamil / Tanglish** | `ta-IN` | **Tested** | Unit-tested with Tamil-English code-mixed phrases (`kadan`, `thiruppi koduthan`, `balance evlo`, `ku`). |
| **Hindi / Hinglish** | `hi-IN` | **Unit-Tested** | Unit-tested with Hindi-English code-mixed phrases (`udhaar`, `wapas jama`, `hisab kitna`, `ko`/`ne`/`ka`). |
| **Telugu** | `te-IN` | **Untested** | Language selectable in UI; native speech & colloquial phrasing not yet tested. |
| **Kannada** | `kn-IN` | **Untested** | Language selectable in UI; native speech & colloquial phrasing not yet tested. |
| **Malayalam** | `ml-IN` | **Untested** | Language selectable in UI; native speech & colloquial phrasing not yet tested. |
