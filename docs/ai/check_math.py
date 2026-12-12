import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'presentation\view\index.html', 'r', encoding='utf-8') as f:
    text = f.read()

math_inline = re.findall(r'\$([^\$]+)\$', text)
print(f'Total inline math found: {len(math_inline)}')

math_block = re.findall(r'\$\$([^\$]+)\$\$', text)
print(f'Total block math found: {len(math_block)}')

print("Sample inline math:")
for m in math_inline[:5]:
    print("  *", m)

print("\nSample block math:")
for m in math_block[:3]:
    print("  *", m[:80])
