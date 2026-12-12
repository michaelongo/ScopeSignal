
import os
from pathlib import Path

import requests
from dotenv import load_dotenv


# Locate the root project folder
PROJECT_ROOT = Path(__file__).resolve().parent.parent

# Load API credentials from the root .env file
load_dotenv(PROJECT_ROOT / ".env")

API_KEY = os.getenv("ADAPTION_API_KEY")

if not API_KEY:
    raise ValueError(
        "ADAPTION_API_KEY not found. Check your root .env file."
    )


# Adaption AI models endpoint
API_URL = "https://api.prod.adaptionlabs.ai/api/v1/models"

headers = {
    "Authorization": f"Bearer {API_KEY}",
    "Content-Type": "application/json"
}


def test_connection():

    print("Connecting to Adaption AI...")

    try:
        response = requests.get(
            API_URL,
            headers=headers,
            timeout=30
        )

        print("HTTP Status:", response.status_code)

        if response.status_code == 200:

            data = response.json()

            print("\nConnection successful!")
            print("\nAvailable models:")

            models = data.get("data", [])

            for model in models:
                print("-", model.get("id"))

            if not models:
                print("No models were returned.")

        else:
            print("\nAPI returned an error.")
            print(response.text[:1000])

    except requests.RequestException as error:
        print("\nConnection failed:", error)


if __name__ == "__main__":
    test_connection()
