import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'presentation\view\index.html', 'r', encoding='utf-8') as f:
    lines = f.readlines()

print(f"Total lines in index.html: {len(lines)}")

for i, l in enumerate(lines):
    if 'paper-passage-card' in l or 'paper-passage-body' in l or '<!-- PAPER PASSAGE' in l:
        print(f"L{i+1}: {l.strip()[:100]}")
    elif '<section' in l or '</section>' in l:
        print(f"L{i+1}: >>> {l.strip()[:80]}")
