import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'presentation\view\index.html', 'r', encoding='utf-8') as f:
    content = f.read()

def show_context(sid, lnum):
    p1 = content.find(f'<section id="{sid}"')
    p2 = content.find('</section>', p1)
    sec_lines = content[p1:p2+len('</section>')].splitlines()
    print(f"=== {sid} around line {lnum} ===")
    for i in range(max(0, lnum - 8), min(len(sec_lines), lnum + 3)):
        print(f"L{i+1}: {sec_lines[i]}")

show_context("sec-mod1", 196)
show_context("sec-mod2", 36)
show_context("sec-mod4", 21)
show_context("sec-mod4", 85)
show_context("sec-mod5", 127)
