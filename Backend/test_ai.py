
import os
import json
import requests
from pathlib import Path
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).resolve().parent.parent
load_dotenv(ROOT_DIR / ".env")

API_KEY = os.getenv("ADAPTION_API_KEY")

API_URL = "https://api.prod.adaptionlabs.ai/api/v1/chat/completions"
MODEL = "glm-5.3-flash"

if not API_KEY:
    raise ValueError("API key not found in .env")


SYSTEM_PROMPT = """
You are ScopeSignal, a project requirements analyst.

Analyse the user's project request and return a JSON object.

Use exactly these keys:

{
  "confirmed": [
    {
      "requirement": "string",
      "evidence": "exact original phrase",
      "reason": "string"
    }
  ],
  "unclear": [
    {
      "requirement": "string",
      "evidence": "exact original phrase",
      "reason": "string"
    }
  ],
  "missing": [
    {
      "requirement": "string",
      "reason": "string"
    }
  ],
  "deliverables": ["string"],
  "questions": ["string"],
  "project_brief": "string"
}

Rules:
- Return valid JSON only.
- Do not use Markdown code fences.
- Never invent requirements.
- Evidence must be copied from the original request.
- Unspecified information belongs in missing or unclear.
- Keep the response concise.
"""

USER_PROMPT = """
Analyse this client request:

Build a modern e-commerce website for my clothing brand.
It should have product listings, user login and payment options.
I need it quickly.
"""

payload = {
    "model": MODEL,
    "messages": [
        {
            "role": "system",
            "content": SYSTEM_PROMPT
        },
        {
            "role": "user",
            "content": USER_PROMPT
        }
    ],
    "response_format": {
        "type": "json_object"
    },
    "temperature": 0.1,
    "max_tokens": 4000
}

headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}


print("Sending request to ScopeSignal AI...")

try:
    response = requests.post(
        API_URL,
        headers=headers,
        json=payload,
        timeout=120
    )

    print("HTTP Status:", response.status_code)

    if response.status_code != 200:
        print("API Error:", response.text[:2000])
        raise SystemExit(1)

    result = response.json()

    choice = result["choices"][0]
    message = choice["message"]

    content = message.get("content", "")
    finish_reason = choice.get("finish_reason")

    print("\nFinish reason:", finish_reason)
    print("Response length:", len(content))

    if not content:
        print("The model returned empty content.")
        raise SystemExit(1)

    try:
        analysis = json.loads(content)

        print("\nSUCCESS! Valid JSON received.")
        print(json.dumps(
            analysis,
            indent=4,
            ensure_ascii=False
        ))

    except json.JSONDecodeError as error:
        print("\nJSON PARSING FAILED")
        print("Error:", error)

        print("\nLast 500 characters of raw response:")
        print(content[-500:])

        print("\nFirst 500 characters of raw response:")
        print(content[:500])

except requests.RequestException as error:
    print("\nConnection error:", error)

except (KeyError, TypeError, ValueError) as error:
    print("\nResponse handling error:", error)
