import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r"presentation\view\index.html", "r", encoding="utf-8") as f:
    content = f.read()

p1 = content.find('<section id="sec-mod1"')
p2 = content.find('</section>', p1)
sec_mod1_lines = content[p1:p2+10].split("\n")

print("Lines 190 to 205 of sec-mod1:")
for idx in range(190, min(205, len(sec_mod1_lines))):
    print(f"L{idx+1}: {sec_mod1_lines[idx][:80]}")
