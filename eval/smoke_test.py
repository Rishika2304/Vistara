import json

from llm import ask_json, load_prompt

QUESTION = "What is the difference between SQL and NoSQL databases?"
KEY_POINTS = [
    "SQL uses tables with a fixed schema; NoSQL uses flexible schemas",
    "SQL uses joins; NoSQL often embeds related data in one document",
    "SQL usually scales vertically; NoSQL usually scales horizontally",
    "Use SQL for structured relational data and NoSQL for flexible, fast-changing data",
]
ANSWER = "SQL mein data tables mein hota hai with fixed schema, aur NoSQL jaise MongoDB mein flexible documents hote hain."

EXPECTED = {"coveredKeyPoints", "correctness", "completeness", "clarity",
            "examplesAndDepth", "missingConcepts", "improvedSampleAnswer"}

prompt = load_prompt("grade_answer.txt", question=QUESTION, keyPoints=KEY_POINTS, answer=ANSWER)
result = ask_json(prompt)
print(json.dumps(result, indent=2, ensure_ascii=False))

missing = EXPECTED - set(result)
if missing:
    print("PROBLEM: the reply is missing fields:", sorted(missing))
else:
    scores = [result[k] for k in ("correctness", "completeness", "clarity", "examplesAndDepth")]
    print("Overall score:", round(sum(scores) / 4, 1), "/ 10")