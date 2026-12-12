import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'presentation\view\index.html', 'r', encoding='utf-8') as f:
    content = f.read()

def inspect_sec(sid, target_lines):
    p1 = content.find(f'<section id="{sid}"')
    p2 = content.find('</section>', p1)
    sec_lines = content[p1:p2+len('</section>')].splitlines()
    print(f'=== Inspection of {sid} (Total lines: {len(sec_lines)}) ===')
    for tl in target_lines:
        start = max(0, tl - 6)
        end = min(len(sec_lines), tl + 6)
        print(f'-- Around line {tl} in {sid} --')
        for i in range(start, end):
            print(f'{i+1:3d}: {sec_lines[i][:100]}')

inspect_sec('sec-mod1', [196])
inspect_sec('sec-mod2', [36])
inspect_sec('sec-mod4', [21, 85])
inspect_sec('sec-mod5', [127])
