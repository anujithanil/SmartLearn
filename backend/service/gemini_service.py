from google import genai
from flask import current_app
import time
from google.genai.errors import ServerError
import json


class GeminiService:
    _client = None

    @classmethod
    def configure(cls):
        if cls._client is None:
            cls._client = genai.Client(api_key=current_app.config["GEMINI_API_KEY"])
        return cls._client

    @staticmethod
    def generate_summary(transcript):

        GeminiService.configure()

        client = GeminiService.configure()

        prompt = f"""
You are an educational assistant.

Summarize the following lecture transcript.

Requirements:
- Keep the summary between 150 and 250 words.
- Use simple language.
- Cover all important concepts.
- Do not add information that is not in the transcript.
- Return only the summary.

Transcript:

{transcript}
"""

        response = GeminiService.retry(lambda: client.models.generate_content(model="gemini-3.5-flash-lite",contents=prompt))
        return response.text.strip()

    @staticmethod
    def generate_quiz(transcript):

        GeminiService.configure()

        client = GeminiService.configure()

        prompt = f"""
Generate exactly 3 or 5  multiple-choice questions from the following lecture transcript.

Rules:
- Return ONLY valid JSON.
- Do not wrap the response in markdown.
- Do not include explanations.
- Each question must have four options.
- correct_option must be one of: A, B, C, D.

JSON format:

[
  {{
    "question": "...",
    "option_a": "...",
    "option_b": "...",
    "option_c": "...",
    "option_d": "...",
    "correct_option": "A"
  }}
]

Transcript:

{transcript}
"""

        response = GeminiService.retry(lambda: client.models.generate_content(model="gemini-3.5-flash-lite",contents=prompt))
        text = response.text.strip()

        # Remove markdown fences if Gemini adds them
        if text.startswith("```"):
            lines = text.splitlines()
            text = "\n".join(
                line for line in lines
                if not line.strip().startswith("```")
            )

        return json.loads(text)
    @staticmethod
    def retry(operation, max_retries=5):

        delay = 30

        for attempt in range(max_retries):

            try:

                return operation()

            except ServerError as e:

                if "503" not in str(e):
                    raise

                current_app.logger.warning(
                    f"Gemini busy. Retrying in {delay} seconds..."
                )

                time.sleep(delay)

                delay *= 2

        raise Exception("Gemini unavailable after maximum retries.")
        