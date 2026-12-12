import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\another-resources\translated_paper.html", "r", encoding="utf-8") as f:
    content = f.read()

print("translated_paper.html length:", len(content))
# Find h1, h2, h3 tags
headings = re.findall(r'<h[1-4][^>]*>(.*?)</h[1-4]>', content)
print(f"Total headings: {len(headings)}")
for h in headings[:25]:
    print(" - ", h.strip())
