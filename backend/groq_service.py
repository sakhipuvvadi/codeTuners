import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

def analyze_code(code, language):

    prompt = f"""
Analyze the following {language} code and return structured analysis.

IMPORTANT RULES:
- Return ONLY valid JSON.
- No markdown.
- No explanations outside JSON.
- No triple quotes.
- Escape newlines using \\n.
- Do NOT use Python docstrings.
- Summary must be 4–6 detailed sentences.
- Each issue must contain at least 2–3 sentences.
- Provide at least 4 meaningful entries per section if applicable.
- Always include valid Big-O time and space complexity.
- For every issue, include exact line number.
- Line numbering starts from 1.
- Use category values: bug, security, performance, best_practice.
- Provide two optimized versions:
  1. optimized_code_with_comments → clean readable code with inline comments.
  2. optimized_code_without_comments → production-ready clean code without comments.
-If fewer than 4 real issues exist, intelligently infer additional realistic issues based on code quality, edge cases, maintainability, scalability, and robustness.
Required JSON format:

{{
  "overall_score": 0,
  "component_scores": {{
      "bugs": 0,
      "security": 0,
      "performance": 0,
      "best_practices": 0
  }},
  "summary": "",
  "bugs": [],
  "security_vulnerabilities": [],
  "performance_issues": [],
  "best_practice_violations": [],
  "optimized_code_with_comments": "",
  "optimized_code_without_comments": "",
  "time_complexity_user": "",
  "space_complexity_user": "",
  "time_complexity_optimized": "",
  "space_complexity_optimized": "",
  "line_issues": [
      {{
        "line": 0,
        "category": "",
        "title": "",
        "description:""
      }}
  ]
}}

Code:
{code}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "system",
                "content": "You are a strict JSON generator. Return only valid JSON."
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0,
        response_format={"type": "json_object"}
    )

    return response.choices[0].message.content
