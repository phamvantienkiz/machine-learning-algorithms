import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    lines = f.readlines()

for idx, line in enumerate(lines):
    if '<section' in line or '</section>' in line:
        print(f"L{idx+1}: {line.strip()[:80]}")
