import sys

sys.stdout.reconfigure(encoding='utf-8')

with open(r'presentation\view\index.html', 'r', encoding='utf-8') as f:
    content = f.read()

def show_sec_head(sid, num_lines=45):
    p1 = content.find(f'<section id="{sid}"')
    p2 = content.find('</section>', p1)
    sec_lines = content[p1:p2+len('</section>')].splitlines()
    print(f'=== First {num_lines} lines of {sid} ===')
    for i in range(min(num_lines, len(sec_lines))):
        print(f'{i+1:3d}: {sec_lines[i][:100]}')

show_sec_head('sec-mod1', 30)
show_sec_head('sec-mod2', 45)
show_sec_head('sec-mod4', 30)
show_sec_head('sec-mod5', 30)
