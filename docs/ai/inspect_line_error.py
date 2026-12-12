import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    lines = f.readlines()

for idx in range(415, 435):
    if idx < len(lines):
        print(f"L{idx+1}: {lines[idx].strip()[:80]}")
