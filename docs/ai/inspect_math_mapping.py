import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\metadata.json", "r", encoding="utf-8") as f:
    meta = json.load(f)

tokens = meta.get("math_tokens", [])
print(f"Total math tokens in metadata: {len(tokens)}")
for t in tokens[:10]:
    print(t)

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    html = f.read()

print("Does translated_paper.html have MATH_TOKEN?", "MATH_TOKEN" in html)
